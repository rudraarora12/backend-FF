import { randomUUID } from 'node:crypto';
import { catalog } from '../models/catalog.model.js';
import { HttpError, integer, text } from '../utils/validation.js';

const mentors = new Map(catalog.mentors.map(mentor => [mentor.id, mentor]));

export function bookingController(bookings) {
  return {
    async reserve(req, res) {
      const { candidateId, date, time } = req.body || {};
      const candidate = mentors.get(candidateId);
      const slot = candidate?.slots.find(item => item.date === date && item.times.includes(time));
      if (!slot) throw new HttpError(400, 'Choose an available demo time slot.');
      const offset = date === 'Today' ? 0 : date === 'Tomorrow' ? 1 : 2;
      const now = new Date();
      const scheduledFor = new Date(now.getTime() + offset * 86400000).toISOString().slice(0, 10);
      const { booking, created } = await bookings.reserve(req.user.uid, {
        id: randomUUID(), candidateId, candidateName: candidate.name, company: candidate.company,
        role: candidate.role, date, scheduledFor, time, duration: '30 minutes',
        price: candidate.price, status: 'Upcoming', createdAt: now.toISOString(),
      });
      if (!booking) throw new HttpError(409, 'This slot has already been booked. Choose another time.');
      res.status(created ? 201 : 200).json(booking);
    },

    async list(req, res) {
      res.json(await bookings.list(req.user.uid));
    },

    async get(req, res) {
      const booking = await bookings.get(req.user.uid, req.params.id);
      if (!booking) throw new HttpError(404, 'Booking not found.');
      res.json(booking);
    },

    async review(req, res) {
      const review = {
        rating: integer(req.body?.rating, 'Rating', 1, 5),
        text: text(req.body?.text, 'Feedback', 2000, true),
        createdAt: new Date().toISOString(),
      };
      const booking = await bookings.addReview(req.user.uid, req.params.id, review);
      if (booking) return res.json(booking);
      if (await bookings.get(req.user.uid, req.params.id)) {
        throw new HttpError(409, 'This booking already has a review.');
      }
      throw new HttpError(404, 'Booking not found.');
    },
  };
}
