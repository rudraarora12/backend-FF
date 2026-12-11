import { Link, useLocation } from 'react-router-dom';

const difficulties = ['', 'Very easy', 'Easy', 'Medium', 'Hard', 'Very hard'];

export default function ExperienceCard({ experience }) {
  const { pathname, search } = useLocation();
  const company = experience.companyName || experience.company;
  const summary = experience.summary || experience.candidateExperience;
  const rounds = experience.roundsCount || experience.rounds?.length || 0;

  return (
    <article className="directory-card report-tile">
      <header className="catalog-card-heading">
        <div>
          <p className="catalog-caption">{company} · {experience.year}</p>
          <h2>{experience.role}</h2>
        </div>
        {experience.result && <span className="catalog-chip" data-outcome={experience.result}>{experience.result}</span>}
      </header>
      {summary && <p className="catalog-description">{summary}</p>}
      <ul className="catalog-tags" aria-label="Interview details">
        <li>{rounds} {rounds === 1 ? 'round' : 'rounds'}</li>
        <li>{difficulties[experience.difficulty] || 'Medium'} difficulty</li>
        {(experience.topTopics || experience.topics || []).slice(0, 3).map(topic => <li key={topic}>{topic}</li>)}
      </ul>
      <footer className="catalog-card-footer">
        <p className="catalog-caption">{experience.authorName}{experience.authorCollege ? ' · ' + experience.authorCollege : ''}</p>
        <Link className="directory-guide-link" to={`/experience/${experience.id}`} state={pathname === '/experiences' ? { reportSearch: search } : undefined} aria-label={`Read ${company} ${experience.role} report`}>
          Read interview report <span aria-hidden="true">→</span>
        </Link>
      </footer>
    </article>
  );
}
