const DIFF_COLORS = { Easy: 'var(--accent-emerald)', Medium: 'var(--accent-amber)', Hard: 'var(--accent-rose)' };

export default function ExperienceRound({ round, index }) {
  const color = DIFF_COLORS[round.difficulty] || 'var(--accent-cyan)';
  return (
    <div className="round-card glass-panel" style={{ borderLeft: `3px solid ${color}` }}>
      <div className="round-header">
        <span className="round-number" style={{ color: color }}>Round {index + 1}</span>
        <h4>{round.name || round.type}</h4>
        <span className="round-difficulty" style={{ color, borderColor: color }}>{round.difficulty}</span>
      </div>
      {round.duration && <div className="round-duration">⏱ {round.duration}</div>}
      {round.topics && (
        <div className="round-topics">
          <strong>Topics: </strong>
          {Array.isArray(round.topics) ? round.topics.join(', ') : round.topics}
        </div>
      )}
      {round.questions && (
        <div className="round-questions">
          <strong>Questions asked: </strong>
          {Array.isArray(round.questions) ? round.questions.join(', ') : round.questions}
        </div>
      )}
    </div>
  );
}
