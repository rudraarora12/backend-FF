import { useEffect, useState } from 'react';

const STATUS_STEPS = [
  { pct: 20, msg: 'INITIALIZING QUANTUM NEURAL CORE...' },
  { pct: 50, msg: 'SYNCHRONIZING COMPANY TELEMETRY...' },
  { pct: 80, msg: 'LOADING 3,240+ CANDIDATE EXPERIENCES...' },
  { pct: 100, msg: 'SYSTEM READY!' }
];

export default function Preloader({ onDone }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += 5;
      setProgress(current);
      if (current >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setFadeOut(true);
          setTimeout(() => {
            setVisible(false);
            onDone?.();
          }, 600);
        }, 300);
      }
    }, 35);
    return () => clearInterval(interval);
  }, [onDone]);

  const step = STATUS_STEPS.find(s => progress <= s.pct) || STATUS_STEPS[STATUS_STEPS.length - 1];

  if (!visible) return null;

  return (
    <div id="app-preloader" className={fadeOut ? 'fade-out' : ''}>
      <div className="preloader-card">
        <div className="preloader-spinner-wrap">
          <div className="preloader-ring-outer"></div>
          <div className="preloader-ring-inner"></div>
          <div className="preloader-logo-core">II</div>
        </div>
        <h3 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '0.25rem' }}>
          Interview<span style={{ color: 'var(--accent-cyan)' }}>.</span>Intelligence
        </h3>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
          Know what companies actually ask.
        </p>
        <div className="preloader-bar-track">
          <div className="preloader-bar-fill" style={{ width: `${progress}%` }}></div>
        </div>
        <div className="preloader-status-text">{step.msg}</div>
      </div>
    </div>
  );
}
