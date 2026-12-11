import { randomUUID } from 'node:crypto';
import { catalog } from '../models/catalog.model.js';
import { HttpError, experienceInput, text } from '../utils/validation.js';

const pageSize = 50;

function readCursor(value) {
  if (!value) return null;
  const [createdAt, id, extra] = text(value, 'Cursor', 1200, true).split('|');
  if (extra !== undefined || !Number.isFinite(Date.parse(createdAt)) || !id || !/^exp_[0-9a-f-]{36}$/.test(id)) {
    throw new HttpError(400, 'Invalid reports cursor.');
  }
  return { createdAt, id };
}

export function experienceController(reports, profiles) {
  async function publicReport(id) {
    const report = await reports.getPublic(id);
    if (!report) throw new HttpError(404, 'Interview report not found.');
    return report;
  }

  return {
    async list(req, res) {
      const cursor = readCursor(req.query.before);
      const page = await reports.listPublic(cursor, pageSize + 1);
      const items = page.slice(0, pageSize);
      const last = items.at(-1);
      res.json({
        items: cursor ? items : [...items, ...catalog.experiences],
        next: page.length > pageSize ? last.createdAt + '|' + last.id : null,
      });
    },

    async get(req, res) {
      const report = await publicReport(req.params.id);
      const count = await reports.countVotes(report.id);
      res.json({ ...report, helpfulVotes: (report.helpfulVotes || 0) + count });
    },

    async create(req, res) {
      const data = experienceInput(req.body || {});
      const profile = await profiles.get(req.user);
      const report = await reports.create(req.user.uid, {
        ...data,
        id: 'exp_' + randomUUID(),
        createdAt: new Date().toISOString(),
        authorName: data.anonymous ? 'Anonymous Candidate' : profile.name,
        authorCollege: data.anonymous ? '' : profile.college,
        helpfulVotes: 0,
        moderationStatus: 'Approved',
      });
      res.status(201).json(report);
    },

    async vote(req, res) {
      const report = await publicReport(req.params.id);
      const count = await reports.addVote(report.id, req.user.uid);
      res.json({ helpfulVotes: (report.helpfulVotes || 0) + count });
    },

    async listMine(req, res) {
      res.json(await reports.listOwned(req.user.uid));
    },

    async moderationQueue(_req, res) {
      res.json(await reports.listForModeration());
    },

    async moderate(req, res) {
      const { status } = req.body || {};
      if (!['Approved', 'Flagged'].includes(status)) throw new HttpError(400, 'Choose a valid moderation status.');
      const report = await reports.setStatus(req.params.id, status);
      if (!report) throw new HttpError(404, 'Submitted report not found.');
      res.json(report);
    },
  };
}
