import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { once } from 'node:events';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { basename, dirname, join, resolve } from 'node:path';
import { test } from 'node:test';
import { createApp } from '../src/app.js';
import { connectDatabase } from '../src/config/database.js';
import { startLocalMongo } from '../src/config/local-mongo.js';
import { createApiRouter } from '../src/routes/api.routes.js';

const identities = {
  student: { uid: 'test-student', name: 'Sample Student', email: 'student@example.test' },
  peer: { uid: 'test-peer', name: 'Sample Peer', email: 'peer@example.test' },
  moderator: { uid: 'test-admin', name: 'Sample Moderator', admin: true },
};

async function verifyToken(token) {
  if (!Object.hasOwn(identities, token)) throw new Error('Unknown test token.');
  return identities[token];
}

const student = 'student';
const peer = 'peer';
const moderator = 'moderator';
const allowedOrigin = 'https://demo.example';
const newReport = {
  company: 'Amazon',
  role: 'Software Engineer Intern',
  year: 2026,
  result: 'Selected',
  difficulty: 3,
  rounds: [{ type: 'Technical', topics: 'Graphs, Trees; Graphs', questions: 'Two Sum\nCourse Schedule' }],
  prepAdvice: 'Practice explaining trade-offs.',
};

test('CE2 API against isolated MongoDB', { timeout: 90000 }, async suite => {
  const parent = resolve(tmpdir());
  const folder = await mkdtemp(join(parent, 'interview-ce2-test-'));
  const coverage = new Set();
  let mongo, connection, http, base, routes, report, anonymous, booking, candidate, question, company;
  let requests = 0;

  async function startApi() {
    connection = await connectDatabase(mongo.uri, 'interview_ce2_test');
    const app = createApp({ db: connection.db, verifyToken, allowedOrigins: [allowedOrigin] });
    routes = createApiRouter(connection.db, verifyToken).stack
      .filter(layer => layer.route)
      .flatMap(({ route }) => Object.keys(route.methods).map(method => ({
        method: method.toUpperCase(),
        path: route.path,
        pattern: new RegExp('^' + route.path.replace(/:\w+/g, '[^/]+') + '$'),
      })));
    http = app.listen(0, '127.0.0.1');
    await once(http, 'listening');
    base = 'http://127.0.0.1:' + http.address().port + '/api';
  }

  async function stopApi() {
    if (http?.listening) await new Promise(done => http.close(done));
    await connection?.client.close();
    http = undefined;
    connection = undefined;
  }

  async function request(path, { method = 'GET', user, body, status = 200, headers = {} } = {}) {
    const route = routes.find(item => item.method === method && item.pattern.test(path.split('?')[0]));
    if (route) coverage.add(method + ' ' + route.path);
    const response = await fetch(base + path, {
      method,
      headers: {
        ...(user ? { Authorization: 'Bearer ' + user } : {}),
        ...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
        ...headers,
      },
      body: typeof body === 'string' ? body : JSON.stringify(body),
      signal: AbortSignal.timeout(5000),
    });
    requests++;
    assert.equal(response.status, status, method + ' ' + path);
    if (method === 'OPTIONS') return response;
    return response.json();
  }

  const put = (path, user, body, status) => request(path, { method: 'PUT', user, body, status });
  const post = (path, user, body, status = 201) => request(path, { method: 'POST', user, body, status });

  try {
    mongo = await startLocalMongo(folder);
    await startApi();

    await suite.test('health, companies, questions, mentors and seed reports', async () => {
      assert.equal((await request('/health')).status, 'ok');
      const companies = await request('/companies');
      const questions = await request('/questions');
      const mentors = await request('/mentors');
      assert.equal(companies.length, 10);
      assert.equal(questions.length, 10);
      assert.equal(mentors.length, 5);
      company = companies[0];
      question = questions[0];
      candidate = mentors[0];
      assert.equal((await request('/experiences')).items.length, 8);
      assert.equal((await request('/experiences/exp-1')).id, 'exp-1');
      await request('/experiences/missing', { status: 404 });
      await request('/experiences?before=invalid', { status: 400 });
    });

    await suite.test('bearer tokens, validation and account-isolated profiles', async () => {
      await request('/me', { status: 401 });
      await request('/me', { user: 'invalid-session', status: 401 });
      assert.equal((await request('/me', { user: student })).name, 'Sample Student');
      const saved = await put('/me/profile', student, {
        name: 'Submission Student', college: 'Example College', graduationYear: 2028,
      });
      assert.equal(saved.name, 'Submission Student');
      assert.equal(saved.graduationYear, 2028);
      assert.equal((await request('/me', { user: peer })).name, 'Sample Peer');
      await put('/me/profile', student, { name: 'Bad year', graduationYear: '2028' }, 400);
    });

    await suite.test('publish, anonymous reports, question extraction and ownership', async () => {
      await post('/experiences', student, { ...newReport, rounds: [] }, 400);
      await post('/experiences', null, newReport, 401);
      report = await post('/experiences', student, { ...newReport, ownerId: identities.peer.uid });
      anonymous = await post('/experiences', peer, { ...newReport, anonymous: true });
      assert.equal(report.authorName, 'Submission Student');
      assert.equal(report.authorCollege, 'Example College');
      assert.deepEqual(report.topics, ['Graphs', 'Trees']);
      assert.deepEqual(report.questions, ['Two Sum', 'Course Schedule']);
      const publicAnonymous = await request('/experiences/' + anonymous.id);
      assert.equal(publicAnonymous.authorName, 'Anonymous Candidate');
      assert.equal(publicAnonymous.authorCollege, '');
      assert.ok(!('ownerId' in publicAnonymous));
      assert.deepEqual((await request('/me/experiences', { user: student })).map(item => item.id), [report.id]);
      assert.deepEqual((await request('/me/experiences', { user: peer })).map(item => item.id), [anonymous.id]);
      assert.ok((await request('/experiences')).items.some(item => item.id === report.id));
    });

    await suite.test('add and remove all bookmark types; suppress duplicates', async () => {
      for (const [type, id] of [['companies', company.id], ['questions', question.id], ['experiences', report.id]]) {
        const path = '/me/bookmarks/' + type + '/' + id;
        await put(path, student, { saved: true });
        const repeated = await put(path, student, { saved: true });
        assert.deepEqual(repeated.bookmarks[type], [id]);
        assert.deepEqual((await request('/me', { user: peer })).bookmarks[type], []);
        assert.deepEqual((await put(path, student, { saved: false })).bookmarks[type], []);
      }
      await put('/me/bookmarks/companies/missing', student, { saved: true }, 404);
      await put('/me/bookmarks/questions/' + question.id, student, { saved: 'true' }, 400);
      await put('/me/bookmarks/companies/' + company.id, student, { saved: true });
    });

    await suite.test('helpful votes on new and bundled reports; one vote per user', async () => {
      const path = '/experiences/' + report.id + '/helpful';
      await Promise.all([put(path, student), put(path, student)]);
      assert.equal((await put(path, peer)).helpfulVotes, 2);
      assert.equal((await request('/experiences/' + report.id)).helpfulVotes, 2);
      const seedVotes = (await request('/experiences/exp-1')).helpfulVotes;
      assert.equal((await put('/experiences/exp-1/helpful', student)).helpfulVotes, seedVotes + 1);
    });

    await suite.test('planner completion, undo, validation and separation', async () => {
      const data = { company: 'amazon', role: 'SDE Intern', duration: 14, day: 2, completed: true };
      await put('/me/plans/day', student, { ...data, day: 15 }, 400);
      await Promise.all([put('/me/plans/day', student, data), put('/me/plans/day', student, { ...data, day: 1 })]);
      await put('/me/plans/day', student, { ...data, duration: 7, day: 3 });
      await put('/me/plans/day', student, { ...data, completed: false });
      const plans = await request('/me/plans', { user: student });
      assert.deepEqual(plans.find(item => item.plan.endsWith('_14')).completedDays, [1]);
      assert.deepEqual(plans.find(item => item.plan.endsWith('_7')).completedDays, [3]);
      assert.deepEqual(await request('/me/plans', { user: peer }), []);
    });

    await suite.test('planner exercise progress persists independently of day completion', async () => {
      const path = '/me/plans/exercise';
      const url = 'https://leetcode.com/problems/two-sum/';
      const data = { company: 'amazon', role: 'SDE Intern', duration: 14, day: 1, exerciseUrl: url, completed: true };
      await put(path, null, data, 401);
      await put(path, student, { ...data, day: 2 }, 400);
      await Promise.all([put(path, student, data), put(path, student, data)]);
      await put(path, student, { ...data, day: 13 });
      const plans = await request('/me/plans', { user: student });
      const plan = plans.find(item => item.plan.endsWith('_14'));
      assert.deepEqual(plan.completedDays, [1]);
      assert.deepEqual(plan.completedExercises, [{ day: 1, url }, { day: 13, url }]);
      assert.deepEqual(await request('/me/plans', { user: peer }), []);
      const updated = await put(path, student, { ...data, day: 13, completed: false });
      assert.deepEqual(updated.completedExercises, [{ day: 1, url }]);
      assert.deepEqual(updated.completedDays, [1]);
    });

    await suite.test('book a mentor, reload a booking, keep bookings private and handle conflicts', async () => {
      const slot = { candidateId: candidate.id, date: candidate.slots[0].date, time: candidate.slots[0].times[0] };
      await post('/bookings', student, { ...slot, time: 'invalid' }, 400);
      booking = await post('/bookings', student, { ...slot, price: 1 });
      assert.equal(booking.price, candidate.price);
      assert.equal((await post('/bookings', student, slot, 200)).id, booking.id);
      await post('/bookings', peer, slot, 409);
      assert.equal((await request('/me/bookings', { user: student }))[0].id, booking.id);
      assert.deepEqual(await request('/me/bookings', { user: peer }), []);
      assert.equal((await request('/me/bookings/' + booking.id, { user: student })).status, 'Upcoming');
      await request('/me/bookings/' + booking.id, { user: peer, status: 404 });
    });

    await suite.test('session reviews, rating bounds and duplicate protection', async () => {
      const path = '/me/bookings/' + booking.id + '/review';
      await put(path, peer, { rating: 4, text: 'Test' }, 404);
      await put(path, student, { rating: 6, text: 'Test' }, 400);
      const finished = await put(path, student, { rating: 4, text: 'Useful practice' });
      assert.equal(finished.status, 'Completed');
      assert.equal(finished.review.rating, 4);
      await put(path, student, { rating: 5, text: 'Duplicate' }, 409);
    });

    await suite.test('admin authorization, moderation visibility and restoration', async () => {
      await request('/admin/experiences', { user: student, status: 403 });
      assert.equal((await request('/admin/experiences', { user: moderator })).length, 2);
      const path = '/admin/experiences/' + report.id + '/status';
      await put(path, student, { status: 'Flagged' }, 403);
      await put(path, moderator, { status: 'Flagged' });
      assert.ok(!(await request('/experiences')).items.some(item => item.id === report.id));
      await request('/experiences/' + report.id, { status: 404 });
      await put('/experiences/' + report.id + '/helpful', peer, undefined, 404);
      assert.equal((await request('/me/experiences', { user: student }))[0].moderationStatus, 'Flagged');
      await put(path, moderator, { status: 'Approved' });
      assert.equal((await request('/experiences/' + report.id)).id, report.id);
    });

    await suite.test('pagination, CORS, request limits and unknown routes', async () => {
      const batch = Array.from({ length: 55 }, () => {
        const id = 'exp_' + randomUUID();
        return { _id: id, id, companySlug: 'sample', createdAt: '2026-10-09T00:00:00.000Z', ownerId: identities.peer.uid };
      });
      await connection.db.collection('experiences').insertMany(batch);
      const first = await request('/experiences');
      assert.ok(first.next);
      const second = await request('/experiences?before=' + encodeURIComponent(first.next));
      assert.equal(second.next, null);
      const ids = [...first.items, ...second.items].map(item => item.id);
      assert.equal(ids.length, new Set(ids).size);
      assert.ok(batch.every(item => ids.includes(item.id)));
      const preflight = await request('/me', { method: 'OPTIONS', status: 204, headers: { Origin: allowedOrigin } });
      assert.equal(preflight.headers.get('access-control-allow-origin'), allowedOrigin);
      await request('/me', { method: 'OPTIONS', status: 403, headers: { Origin: 'https://other.example' } });
      await post('/experiences', student, '{broken', 400);
      await post('/experiences', student, { large: 'a'.repeat(100000) }, 413);
      await request('/does-not-exist', { status: 404 });
    });

    await suite.test('data persists after reconnecting and every declared endpoint was checked', async () => {
      await stopApi();
      await startApi();
      assert.deepEqual((await request('/me', { user: student })).bookmarks.companies, [company.id]);
      assert.equal((await request('/experiences/' + report.id)).helpfulVotes, 2);
      assert.equal((await request('/me/bookings/' + booking.id, { user: student })).review.rating, 4);
      const plans = await request('/me/plans', { user: student });
      assert.equal(plans.length, 2);
      assert.deepEqual(plans.find(item => item.plan.endsWith('_14')).completedExercises, [
        { day: 1, url: 'https://leetcode.com/problems/two-sum/' },
      ]);
      assert.deepEqual([...coverage].sort(), routes.map(item => item.method + ' ' + item.path).sort());
      suite.diagnostic(coverage.size + ' API endpoints exercised, ' + requests + ' HTTP responses checked.');
    });
  } finally {
    await stopApi();
    await mongo?.stop();
    if (dirname(resolve(folder)) === parent && basename(folder).startsWith('interview-ce2-test-')) {
      await rm(folder, { recursive: true, force: true });
    }
  }
});
