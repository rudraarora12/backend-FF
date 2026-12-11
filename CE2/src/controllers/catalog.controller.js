import { catalog } from '../models/catalog.model.js';

export function catalogController(db) {
  return {
    async health(_req, res) {
      await db.command({ ping: 1 });
      res.json({ status: 'ok' });
    },
    companies: (_req, res) => res.json(catalog.companies),
    questions: (_req, res) => res.json(catalog.questions),
    mentors: (_req, res) => res.json(catalog.mentors),
  };
}
