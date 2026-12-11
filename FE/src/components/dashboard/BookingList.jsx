import { Link } from 'react-router-dom';
import useAccountData from '../../hooks/useAccountData';
import { connectService } from '../../services/connectService';
import { backendEnabled } from '../../services/firebaseClient';

export default function BookingList() {
  const { data, pending, error } = useAccountData('/me/bookings');
  const bookings = backendEnabled ? data : connectService.getBookings();

  return (
    <section className="dash-panel">
      <header className="dash-panel-heading">
        <h2>Mock interview bookings</h2>
        <Link className="dash-link" to="/interview-connect">Find a mentor ↗</Link>
      </header>
      {pending && <p className="dash-activity-note" role="status">Loading bookings…</p>}
      {error && <p className="dash-activity-note" role="alert">{error}</p>}
      {bookings && !bookings.length && <p className="dash-activity-note">Your demo bookings will appear here.</p>}
      {Boolean(bookings?.length) && (
        <ul className="catalog-tags" aria-label="Recent demo bookings">
          {bookings.slice(0, 5).map(booking => (
            <li key={booking.id}>
              <Link to={'/video-session?' + new URLSearchParams({ bookingId: booking.id })}>
                {booking.candidateName} · {booking.scheduledFor || booking.date} · {booking.time} · {booking.status}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
