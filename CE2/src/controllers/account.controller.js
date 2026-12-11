import { generateSchedule } from '../data/preparation.js';
import { catalog } from '../models/catalog.model.js';
import { HttpError, integer, text } from '../utils/validation.js';

const planLengths = [7, 14, 30];

function readPlanUpdate(body) {
  const { company, role, duration, day, completed } = body || {};
  const knownCompany = catalog.preparationCompanies.some(item => item.slug === company);
  if (!knownCompany || !planLengths.includes(duration) || typeof completed !== 'boolean') {
    throw new HttpError(400, 'Invalid preparation plan.');
  }
  const number = integer(day, 'Day', 1, duration);
  const targetRole = text(role, 'Role', 120, true);
  const plan = ['ii_prep_v2', company, targetRole, duration].join('_');
  return { plan, day: number, duration, completed };
}

export function accountController(profiles, reports, plans) {
  const bookmarkTargets = {
    companies: id => catalog.companies.some(company => company.id === id),
    experiences: id => reports.getPublic(id),
    questions: id => catalog.questions.some(question => question.id === id),
  };

  return {
    async profile(req, res) {
      res.json(await profiles.get(req.user));
    },

    async updateProfile(req, res) {
      const body = req.body || {};
      const profile = {
        name: text(body.name, 'Name', 100, true),
        college: text(body.college, 'College', 150),
        graduationYear: integer(body.graduationYear, 'Graduation year', 1900, 2100),
      };
      res.json(await profiles.update(req.user, profile));
    },

    async bookmark(req, res) {
      const { type, id } = req.params;
      const { saved } = req.body || {};
      if (!Object.hasOwn(bookmarkTargets, type) || typeof saved !== 'boolean') {
        throw new HttpError(400, 'Invalid bookmark.');
      }
      if (saved && !(await bookmarkTargets[type](id))) throw new HttpError(404, 'Bookmark target not found.');
      res.json(await profiles.setBookmark(req.user, type, id, saved));
    },

    async listPlans(req, res) {
      res.json(await plans.list(req.user.uid));
    },

    async updatePlan(req, res) {
      const { plan, day, completed } = readPlanUpdate(req.body);
      res.json(await plans.setDay(req.user.uid, plan, day, completed));
    },

    async updatePlanExercise(req, res) {
      const { plan, day, duration, completed } = readPlanUpdate(req.body);
      const url = text(req.body.exerciseUrl, 'Exercise URL', 500, true);
      const mission = generateSchedule(duration)[day - 1];
      if (!mission.problems.some(problem => problem.url === url)) {
        throw new HttpError(400, 'Exercise is not part of this day.');
      }
      res.json(await plans.setExercise(req.user.uid, plan, { day, url }, completed));
    },
  };
}
