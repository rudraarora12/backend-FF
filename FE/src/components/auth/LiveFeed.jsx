import { useState, useEffect } from 'react';

const LIVE_REPORTS = [
  { company: 'Amazon', role: 'SDE Intern', result: 'Selected', time: '2m ago', icon: '⚡' },
  { company: 'Google', role: 'SWE L3', result: 'Rejected', time: '5m ago', icon: '🧠' },
  { company: 'Meta', role: 'Rotational SWE', result: 'Selected', time: '8m ago', icon: '🔥' },
  { company: 'Microsoft', role: 'SDE-1', result: 'On Hold', time: '11m ago', icon: '⚙️' },
  { company: 'Stripe', role: 'Backend Engineer', result: 'Selected', time: '14m ago', icon: '💳' },
  { company: 'NVIDIA', role: 'CUDA Engineer', result: 'Selected', time: '19m ago', icon: '🚀' },
];

export default function LiveFeed() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(prev => (prev + 1) % LIVE_REPORTS.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const report = LIVE_REPORTS[current];
  const resultColor = report.result === 'Selected' ? 'var(--accent-emerald)' : report.result === 'Rejected' ? 'var(--accent-rose)' : 'var(--accent-amber)';

  return (
    <div className="live-feed-container">
      <div className="live-badge"><span className="pulse-beacon"></span> LIVE FEED</div>
      <div className="live-chip" key={current}>
        <span className="live-icon">{report.icon}</span>
        <div className="live-details">
          <span className="live-company">{report.company} — {report.role}</span>
          <span className="live-result" style={{ color: resultColor }}>{report.result}</span>
        </div>
        <span className="live-time">{report.time}</span>
      </div>
    </div>
  );
}
