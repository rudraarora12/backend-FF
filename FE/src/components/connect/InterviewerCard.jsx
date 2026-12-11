import { useState } from 'react';

export default function InterviewerCard({ candidate, onBook }) {
  const [imageUnavailable, setImageUnavailable] = useState(false);
  const initials = candidate.name.split(/\s+/).slice(0, 2).map(name => name[0]).join('');

  return (
    <article className="directory-card mentor-tile">
      <header className="catalog-card-heading mentor-header">
        <div className="mentor-avatar" aria-hidden="true">
          {candidate.avatar && !imageUnavailable ? (
            <img src={candidate.avatar} alt="" loading="lazy" width="46" height="46" onError={() => setImageUnavailable(true)} />
          ) : initials}
        </div>
        <div>
          <p className="catalog-caption">{candidate.company} · {candidate.role}</p>
          <h2>{candidate.name}</h2>
        </div>
      </header>
      <p className="catalog-description">{candidate.bio}</p>
      <ul className="catalog-tags" aria-label="Mentor topics">
        {candidate.topics.slice(0, 4).map(topic => <li key={topic}>{topic}</li>)}
      </ul>
      <footer className="catalog-card-footer">
        <div className="mentor-stats">
          <span><strong>{candidate.rating}/5</strong> · {candidate.reviewCount} reviews</span>
          <span>{candidate.availability}</span>
        </div>
        <button type="button" className="directory-guide-link" onClick={onBook} aria-label={`Choose a demo slot with ${candidate.name}`}>
          Choose demo slot <span aria-hidden="true">→</span>
        </button>
      </footer>
    </article>
  );
}
