import { useId } from 'react';

export default function PrepDay({
  mission, isCompleted, isExpanded, completedExercises, completionDisabled,
  onToggleComplete, onToggleExercise, onToggleExpand,
}) {
  const detailsId = useId();

  return (
    <article className="planner-day">
      <header>
        <input type="checkbox" checked={isCompleted} disabled={completionDisabled} onChange={event => onToggleComplete(event.target.checked)} aria-label={`Mark day ${mission.day} complete`} />
        <button className="planner-day-toggle" type="button" aria-expanded={isExpanded} aria-controls={detailsId} onClick={onToggleExpand}>
          <span>
            <span className="catalog-caption">Day {mission.day} · {mission.estTime}</span>
            <strong>{mission.topic}</strong>
          </span>
          <span className="catalog-chip">{mission.priority} priority</span>
          <span className="planner-chevron" aria-hidden="true">⌄</span>
        </button>
      </header>
      <div className="planner-day-details" id={detailsId} hidden={!isExpanded}>
        <ul className="planner-problems">
          {mission.problems.map(problem => (
            <li key={problem.url}>
              <label>
                <input
                  type="checkbox"
                  checked={completedExercises.some(exercise => exercise.url === problem.url)}
                  disabled={completionDisabled}
                  onChange={event => onToggleExercise(problem.url, event.target.checked)}
                />
                {problem.title}
              </label>
              <a href={problem.url} target="_blank" rel="noreferrer" className="dash-link">{problem.platform} ↗</a>
            </li>
          ))}
        </ul>
        <p className="catalog-description">{mission.tip}</p>
      </div>
    </article>
  );
}
