export default function InterviewPattern({ pattern }) {
  if (!pattern || !pattern.length) return null;
  return (
    <div className="pattern-section">
      <h3 className="section-label">Interview Pattern Distribution</h3>
      <div className="pattern-bars">
        {pattern.map(item => (
          <div key={item.label} className="pattern-row">
            <div className="pattern-label">{item.label}</div>
            <div className="pattern-track">
              <div className="pattern-fill" style={{ width: `${item.percentage}%`, '--fill-color': 'var(--accent-cyan)' }}></div>
            </div>
            <div className="pattern-pct">{item.percentage}%</div>
          </div>
        ))}
      </div>
    </div>
  );
}
