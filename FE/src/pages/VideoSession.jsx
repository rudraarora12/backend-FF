import { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import PageHeading from '../components/layout/PageHeading';
import { connectService } from '../services/connectService';
import { api } from '../services/api';
import { backendEnabled } from '../services/firebaseClient';
import useAccountData from '../hooks/useAccountData';
import { useApp } from '../context/AppContext';

export default function VideoSession() {
  const [searchParams] = useSearchParams();
  const bookingId = searchParams.get('bookingId') || (backendEnabled ? '' : 'II-AX2938');
  const cloudBooking = useAccountData(bookingId ? '/me/bookings/' + encodeURIComponent(bookingId) : null);
  const booking = backendEnabled ? cloudBooking.data : connectService.getBookings().find(item => item.id === bookingId);
  const candidateId = booking?.candidateId || searchParams.get('candidateId') || 'cand-101';
  const { user } = useApp();

  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);
  const [screenShare, setScreenShare] = useState(false);
  const [submittedReview, setSubmittedReview] = useState(null);
  const [pending, setPending] = useState(false);
  const [reviewError, setReviewError] = useState('');
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('');

  const candidate = connectService.getCandidateById(candidateId);
  const storedReview = backendEnabled ? booking?.review : connectService.getReviews().find(item => item.bookingId === bookingId);
  const review = submittedReview?.bookingId === bookingId ? submittedReview.review : storedReview;

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (pending || review) return;
    setPending(true);
    setReviewError('');
    try {
      const saved = backendEnabled
        ? (await api('/me/bookings/' + encodeURIComponent(bookingId) + '/review', {
          method: 'PUT', authenticated: true, body: { rating, text: reviewText },
        })).review
        : connectService.submitReview({ bookingId, candidateId, rating, text: reviewText, studentName: user?.name || 'Student' });
      setSubmittedReview({ bookingId, review: saved });
    } catch (error) {
      setReviewError(error.message);
    } finally {
      setPending(false);
    }
  };

  if (backendEnabled && !cloudBooking.data) {
    return (
      <main className="company-directory">
        <PageHeading title="Mock interview room" description={cloudBooking.pending || !user ? 'Loading your booking…' : cloudBooking.error || 'Choose a demo slot to open the room.'}>
          <Link to="/interview-connect" className="btn btn-outline">Back to Connect</Link>
        </PageHeading>
      </main>
    );
  }

  return (
    <main className="company-directory mock-session">
      <PageHeading title="Mock interview room" description={`Demo session with ${candidate?.name || 'Alex Sharma'} · Booking ${bookingId}`}>
        <Link to="/interview-connect" className="btn btn-outline">Leave session</Link>
      </PageHeading>

      {/* MOCK VIDEO GRID */}
      <div className="mock-video-grid">
        <div className="mock-video-tile">
          <div className="video-badge">{candidate?.name} ({candidate?.company})</div>
          <div className="video-placeholder">
            <img src={candidate?.avatar} alt={candidate?.name} className="tile-avatar" />
          </div>
        </div>
        <div className="mock-video-tile">
          <div className="video-badge">You · {user?.name || 'Student'}</div>
          <div className="video-placeholder">
            <div className="tile-avatar fallback">{(user?.name || 'Student').trim().split(/\s+/).slice(0, 2).map(part => part[0]).join('')}</div>
          </div>
        </div>
      </div>

      {/* CONTROLS */}
      <div className="directory-filter-row mock-video-controls" role="group" aria-label="Simulated call controls">
        <button type="button" aria-pressed={micOn} onClick={() => setMicOn(!micOn)}>
          Microphone
        </button>
        <button type="button" aria-pressed={camOn} onClick={() => setCamOn(!camOn)}>
          Camera
        </button>
        <button type="button" aria-pressed={screenShare} onClick={() => setScreenShare(!screenShare)}>
          Share screen
        </button>
      </div>

      {/* POST-SESSION REVIEW */}
      <section className="dash-panel mock-review">
        <h2>Session review</h2>
        {review ? (
          <div className="session-review-summary">
            <p><span className="catalog-chip">Completed</span> <strong>{review.rating} out of 5</strong></p>
            <p className="catalog-description">{review.text}</p>
          </div>
        ) : (
          <form onSubmit={handleReviewSubmit} style={{ marginTop: '1rem' }}>
            <div className="form-group">
              <label htmlFor="session-rating">Rating</label>
              <select id="session-rating" value={rating} onChange={e => setRating(Number(e.target.value))} className="form-input" style={{ width: '160px' }}>
                {[5, 4, 3, 2, 1].map(score => <option key={score} value={score}>{score} out of 5</option>)}
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="session-feedback">Feedback on the session</label>
              <textarea id="session-feedback" className="form-input" rows={3} maxLength={2000} value={reviewText} onChange={e => setReviewText(e.target.value)} placeholder="What helped? What could be improved?" required />
            </div>
            {reviewError && <p role="alert">{reviewError}</p>}
            <button type="submit" className="btn btn-primary" disabled={pending}>{pending ? 'Saving…' : 'Submit review'}</button>
          </form>
        )}
      </section>
    </main>
  );
}
