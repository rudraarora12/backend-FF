// Interview Intelligence — Connect Service (migrated from connectService.js)
import { DEFAULT_CANDIDATES } from '../data/interviewers';

const STORAGE_KEYS = {
  CANDIDATES: "interviewIntelligence_candidates",
  BOOKINGS: "interviewIntelligence_bookings",
  REVIEWS: "interviewIntelligence_reviews"
};

const DEFAULT_BOOKINGS = [
  {
    id: "II-AX2938",
    candidateId: "cand-101",
    candidateName: "Alex Sharma",
    candidateAvatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&q=80",
    company: "Amazon",
    role: "SDE Intern",
    date: "Today",
    time: "06:00 PM",
    duration: "30 minutes",
    price: 299,
    status: "Upcoming",
    createdAt: new Date().toISOString()
  }
];

export const connectService = {
  getCandidates() {
    const stored = localStorage.getItem(STORAGE_KEYS.CANDIDATES);
    if (stored) { try { return JSON.parse(stored); } catch { } }
    localStorage.setItem(STORAGE_KEYS.CANDIDATES, JSON.stringify(DEFAULT_CANDIDATES));
    return DEFAULT_CANDIDATES;
  },

  getCandidateById(id) {
    const list = this.getCandidates();
    return list.find(c => c.id === id) || list[0];
  },

  filterCandidates({ company, role, topic, query }) {
    let list = this.getCandidates();
    if (company && company !== "all") {
      const compNorm = company.toLowerCase().trim();
      list = list.filter(c => c.company.toLowerCase().includes(compNorm) || c.companySlug.toLowerCase().includes(compNorm));
    }
    if (role && role !== "all") {
      const roleNorm = role.toLowerCase().trim();
      list = list.filter(c => c.role.toLowerCase().includes(roleNorm));
    }
    if (topic && topic !== "all") {
      const topicNorm = topic.toLowerCase().trim();
      list = list.filter(c => c.topics.some(t => t.toLowerCase().includes(topicNorm)));
    }
    if (query && query.trim()) {
      const qNorm = query.toLowerCase().trim();
      list = list.filter(c => c.name.toLowerCase().includes(qNorm) || c.company.toLowerCase().includes(qNorm) || c.role.toLowerCase().includes(qNorm) || c.topics.some(t => t.toLowerCase().includes(qNorm)));
    }
    return list;
  },

  getBookings() {
    const stored = localStorage.getItem(STORAGE_KEYS.BOOKINGS);
    if (stored) { try { return JSON.parse(stored); } catch { } }
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(DEFAULT_BOOKINGS));
    return DEFAULT_BOOKINGS;
  },

  createBooking({ candidateId, date, time, duration, price }) {
    const candidate = this.getCandidateById(candidateId);
    const bookings = this.getBookings();
    const newBooking = {
      id: "II-" + Math.random().toString(36).substring(2, 8).toUpperCase(),
      candidateId: candidate.id,
      candidateName: candidate.name,
      candidateAvatar: candidate.avatar,
      company: candidate.company,
      role: candidate.role,
      date: date || "Today",
      time: time || "06:00 PM",
      duration: duration || "30 minutes",
      price: price || candidate.price,
      status: "Upcoming",
      createdAt: new Date().toISOString()
    };
    bookings.unshift(newBooking);
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(bookings));
    candidate.sessionsCompleted = (candidate.sessionsCompleted || 0) + 1;
    this.updateCandidate(candidate);
    return newBooking;
  },

  updateCandidate(updatedCandidate) {
    const candidates = this.getCandidates();
    const idx = candidates.findIndex(c => c.id === updatedCandidate.id);
    if (idx > -1) { candidates[idx] = updatedCandidate; localStorage.setItem(STORAGE_KEYS.CANDIDATES, JSON.stringify(candidates)); }
  },

  cancelBooking(bookingId) {
    const bookings = this.getBookings();
    const item = bookings.find(b => b.id === bookingId);
    if (item) { item.status = "Cancelled"; localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(bookings)); }
    return item;
  },

  submitReview({ bookingId, candidateId, rating, text, studentName }) {
    const reviews = this.getReviews();
    const newReview = { id: "rev-" + Date.now(), bookingId, candidateId, studentName: studentName || "Anonymous", rating: parseInt(rating, 10) || 5, text: text || "Great session!", date: "Just now" };
    reviews.unshift(newReview);
    localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(reviews));
    const candidate = this.getCandidateById(candidateId);
    if (candidate) {
      candidate.reviews = candidate.reviews || [];
      candidate.reviews.unshift(newReview);
      candidate.reviewCount = (candidate.reviewCount || 0) + 1;
      this.updateCandidate(candidate);
    }
    const bookings = this.getBookings();
    const booking = bookings.find(b => b.id === bookingId);
    if (booking) { booking.status = "Completed"; localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(bookings)); }
    return newReview;
  },

  getReviews() {
    const stored = localStorage.getItem(STORAGE_KEYS.REVIEWS);
    if (stored) { try { return JSON.parse(stored); } catch { } }
    return [];
  }
};
