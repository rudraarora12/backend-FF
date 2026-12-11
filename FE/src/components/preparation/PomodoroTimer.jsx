import { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext';

const DURATION = 25 * 60;
const idleStatus = '25 minutes of focus followed by a 5-minute break.';

export default function PomodoroTimer() {
  const [remaining, setRemaining] = useState(DURATION);
  const [deadline, setDeadline] = useState(null);
  const [status, setStatus] = useState(idleStatus);
  const { showToast } = useApp();

  useEffect(() => {
    if (deadline === null) return;
    const interval = setInterval(() => {
      const next = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      if (next > 0) {
        setRemaining(next);
        return;
      }
      clearInterval(interval);
      setDeadline(null);
      setRemaining(DURATION);
      setStatus('Session complete. Take a 5-minute break.');
      showToast('25-minute focus session complete.', 'success');
    }, 250);
    return () => clearInterval(interval);
  }, [deadline, showToast]);

  function toggleTimer() {
    if (deadline !== null) {
      setRemaining(Math.max(1, Math.ceil((deadline - Date.now()) / 1000)));
      setDeadline(null);
      setStatus('Session paused.');
    } else {
      setDeadline(Date.now() + remaining * 1000);
      setStatus('Focus session running.');
    }
  }

  function reset() {
    setDeadline(null);
    setRemaining(DURATION);
    setStatus(idleStatus);
  }

  const minutes = String(Math.floor(remaining / 60)).padStart(2, '0');
  const seconds = String(remaining % 60).padStart(2, '0');

  return (
    <section className="dash-panel planner-timer">
      <h2>Focus timer</h2>
      <p className="planner-timer-value" aria-label={`${minutes} minutes ${seconds} seconds`}>{minutes}:{seconds}</p>
      <p className="catalog-description" role="status">{status}</p>
      <div className="planner-timer-actions">
        <button type="button" className="btn btn-primary" onClick={toggleTimer}>
          {deadline !== null ? 'Pause' : remaining < DURATION ? 'Resume' : 'Start'}
        </button>
        <button type="button" className="btn btn-outline" onClick={reset}>Reset</button>
      </div>
    </section>
  );
}
