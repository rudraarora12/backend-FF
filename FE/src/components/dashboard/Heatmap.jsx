import { HEATMAP_ACTIVITY } from '../../data/dashboard';

export default function Heatmap() {
  const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  const intensities = ['', 'low', 'mid', 'high'];
  return (
    <section className="dash-panel heatmap-widget" aria-labelledby="dash-activity-title">
      <div className="heatmap-header">
        <h2 id="dash-activity-title">Coding activity</h2>
        <div className="heatmap-legend">
          <span>Low</span>
          {intensities.map(i => <div key={i} className={`heat-block ${i}`}></div>)}
          <span>High</span>
        </div>
      </div>
      <p className="dash-activity-note">28 days of sample activity</p>
      <div className="heatmap-day-labels" aria-hidden="true">
        {days.map((d, i) => <span key={i}>{d}</span>)}
      </div>
      <div className="heatmap-grid" aria-hidden="true">
        {HEATMAP_ACTIVITY.map((level, i) => (
          <div
            key={i}
            className={`heat-block ${intensities[level] || ''}`}
            title={`Day ${i + 1}: ${level === 3 ? 'High' : level === 2 ? 'Mid' : level === 1 ? 'Low' : 'No'} activity`}
          ></div>
        ))}
      </div>
    </section>
  );
}
