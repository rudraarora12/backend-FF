import { Router } from 'express';
import { accountController } from '../controllers/account.controller.js';
import { bookingController } from '../controllers/booking.controller.js';
import { catalogController } from '../controllers/catalog.controller.js';
import { experienceController } from '../controllers/experience.controller.js';
import { requireAdmin, requireSession } from '../middleware/auth.js';
import { createBookingModel } from '../models/booking.model.js';
import { createExperienceModel } from '../models/experience.model.js';
import { createPlanModel } from '../models/plan.model.js';
import { createProfileModel } from '../models/profile.model.js';

export function createApiRouter(db, verifyToken) {
  const router = Router();
  const reports = createExperienceModel(db);
  const profiles = createProfileModel(db);
  const catalog = catalogController(db);
  const experience = experienceController(reports, profiles);
  const account = accountController(profiles, reports, createPlanModel(db));
  const bookings = bookingController(createBookingModel(db));
  const auth = requireSession(verifyToken);

  router.get('/health', catalog.health);
  router.get('/companies', catalog.companies);
  router.get('/questions', catalog.questions);
  router.get('/mentors', catalog.mentors);

  router.get('/experiences', experience.list);
  router.get('/experiences/:id', experience.get);
  router.post('/experiences', auth, experience.create);
  router.put('/experiences/:id/helpful', auth, experience.vote);

  router.get('/me', auth, account.profile);
  router.put('/me/profile', auth, account.updateProfile);
  router.get('/me/experiences', auth, experience.listMine);
  router.put('/me/bookmarks/:type/:id', auth, account.bookmark);
  router.get('/me/plans', auth, account.listPlans);
  router.put('/me/plans/day', auth, account.updatePlan);
  router.put('/me/plans/exercise', auth, account.updatePlanExercise);

  router.post('/bookings', auth, bookings.reserve);
  router.get('/me/bookings', auth, bookings.list);
  router.get('/me/bookings/:id', auth, bookings.get);
  router.put('/me/bookings/:id/review', auth, bookings.review);

  router.get('/admin/experiences', auth, requireAdmin, experience.moderationQueue);
  router.put('/admin/experiences/:id/status', auth, requireAdmin, experience.moderate);

  router.use((_req, res) => res.status(404).json({ error: 'API route not found.' }));
  return router;
}
