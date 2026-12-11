import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { connectService } from '../../services/connectService';
import { useApp } from '../../context/AppContext';
import { api } from '../../services/api';
import { backendEnabled } from '../../services/firebaseClient';

export default function BookingModal({ candidate, onClose }) {
  const [selection, setSelection] = useState(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const dialogRef = useRef(null);
  const navigate = useNavigate();
  const { showToast, isLoggedIn } = useApp();

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  async function handleConfirm(event) {
    event.preventDefault();
    if (pending) return;
    if (backendEnabled && !isLoggedIn) {
      onClose();
      navigate('/login', { state: { returnTo: '/interview-connect' } });
      return;
    }
    if (!selection) return;
    const body = { candidateId: candidate.id, ...selection };
    setPending(true);
    setError('');
    try {
      const booking = backendEnabled
        ? await api('/bookings', { method: 'POST', authenticated: true, body })
        : connectService.createBooking(body);
      showToast(`Demo session booked with ${candidate.name}.`, 'success');
      onClose();
      const params = new URLSearchParams({ bookingId: booking.id, candidateId: candidate.id });
      navigate('/video-session?' + params);
    } catch (cause) {
      setError(cause.message);
    } finally {
      setPending(false);
    }
  }

  return (
    <dialog className="catalog-booking" ref={dialogRef} aria-labelledby="booking-title" onCancel={event => { event.preventDefault(); onClose(); }}>
      <form onSubmit={handleConfirm}>
        <header className="catalog-card-heading">
          <div>
            <p className="catalog-caption">30-minute demo session</p>
            <h2 id="booking-title">Choose a time with {candidate.name}</h2>
          </div>
          <button type="button" className="directory-bookmark" onClick={onClose} aria-label="Close booking">×</button>
        </header>
        <p className="catalog-description">The selected slot opens a simulated interview room. No payment is collected.</p>
        {candidate.slots?.length ? candidate.slots.map(slot => (
          <fieldset className="catalog-slot-group" key={slot.date}>
            <legend>{slot.date}</legend>
            <div>
              {slot.times.map(time => (
                <label className="catalog-slot" key={time}>
                  <input
                    type="radio"
                    name="booking-slot"
                    checked={selection?.date === slot.date && selection?.time === time}
                    onChange={() => setSelection({ date: slot.date, time })}
                  />
                  {time}
                </label>
              ))}
            </div>
          </fieldset>
        )) : <p className="catalog-description">No demo slots are available.</p>}
        {error && <p role="alert">{error}</p>}
        <footer className="catalog-booking-actions">
          <button type="button" className="btn btn-outline" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn btn-primary" disabled={pending || (!selection && (!backendEnabled || isLoggedIn))}>
            {pending ? 'Booking…' : backendEnabled && !isLoggedIn ? 'Sign in to book' : 'Confirm demo booking'}
          </button>
        </footer>
      </form>
    </dialog>
  );
}
