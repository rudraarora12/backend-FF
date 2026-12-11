import { useState } from 'react';

const statuses = { solved: 'Solved', 'in-review': 'In review', unsolved: 'Unsolved' };

export default function PracticeTable({ problems }) {
  const [difficulty, setDifficulty] = useState('');
  const [status, setStatus] = useState('');
  const [search, setSearch] = useState('');
  const query = search.trim().toLowerCase();
  const filtered = problems.filter(problem =>
    (!difficulty || problem.diff === difficulty) &&
    (!status || problem.status === status) &&
    (problem.name.toLowerCase().includes(query) || problem.topic.toLowerCase().includes(query))
  );

  return (
    <div>
      <div className="dash-filters">
        <input type="search" aria-label="Search problems" placeholder="Search problems or topics" value={search} onChange={event => setSearch(event.target.value)} />
        <select aria-label="Difficulty" value={difficulty} onChange={event => setDifficulty(event.target.value)}>
          <option value="">All difficulties</option>
          <option>Easy</option><option>Medium</option><option>Hard</option>
        </select>
        <select aria-label="Status" value={status} onChange={event => setStatus(event.target.value)}>
          <option value="">All statuses</option>
          {Object.entries(statuses).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
      </div>
      <p className="dash-result-count" role="status">{filtered.length} of {problems.length} problems</p>
      {filtered.length > 0 ? (
        <ul className="dash-problems">
          {filtered.map(problem => (
            <li key={problem.id}>
              <a className="dash-problem-name" href={problem.url} target="_blank" rel="noreferrer">
                <strong>{problem.name} <span aria-hidden="true">↗</span></strong>
                <span>{problem.topic} · {problem.platform}</span>
              </a>
              <span className="dash-problem-difficulty">{problem.diff}</span>
              <span className="dash-problem-status" data-status={problem.status}>{statuses[problem.status] || problem.status}</span>
            </li>
          ))}
        </ul>
      ) : <p className="dash-empty">No problems match these filters.</p>}
    </div>
  );
}
