export default function ProgressBar({ value, max = 100, className = '', style = {} }) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  return (
    <div className={`progress-track ${className}`} style={style}>
      <div className="progress-fill" style={{ width: `${pct}%` }}></div>
    </div>
  );
}
