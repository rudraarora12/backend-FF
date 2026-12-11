import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

export default function CompanyCard({ company, reportCount, directorySearch }) {
  const { toggleBookmark, isBookmarked, bookmarkStatus, showToast } = useApp();
  const [logoUnavailable, setLogoUnavailable] = useState(false);
  const bookmarked = isBookmarked('companies', company.id);

  async function handleBookmark() {
    try {
      const added = await toggleBookmark('companies', company.id);
      if (added !== null) showToast(added ? `${company.name} saved.` : `${company.name} removed from bookmarks.`, added ? 'success' : 'info');
    } catch (error) {
      showToast(error.message, 'info');
    }
  }

  return (
    <article className="directory-card">
      <header className="directory-card-header">
        <div className="directory-mark" aria-hidden="true">
          {logoUnavailable || !company.logo ? company.name[0] : (
            <img src={company.logo} alt="" loading="lazy" width="28" height="28" onError={() => setLogoUnavailable(true)} />
          )}
        </div>
        <div className="directory-card-title">
          <p>{company.category}</p>
          <h2>{company.name}</h2>
        </div>
        <button type="button" className="directory-bookmark" aria-label={`Bookmark ${company.name}`} aria-pressed={bookmarked} disabled={bookmarkStatus === 'loading'} onClick={handleBookmark}>
          <svg width="18" height="18" fill={bookmarked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinejoin="round" d="M6 4h12v16l-6-4-6 4z" />
          </svg>
        </button>
      </header>

      <dl className="directory-card-facts">
        <div><dt>Candidate reports</dt><dd>{reportCount}</dd></div>
        <div><dt>Est. difficulty</dt><dd>{company.avgDifficulty}<span> / 5</span></dd></div>
      </dl>

      <div className="directory-card-topics">
        <h3>Common topics</h3>
        <ul>{company.topTopics.slice(0, 3).map(topic => <li key={topic}>{topic}</li>)}</ul>
      </div>

      <Link
        className="directory-guide-link"
        to={`/company/${company.slug}`}
        state={{ directorySearch }}
        aria-label={`Open ${company.name} interview guide`}
      >Open interview guide <span aria-hidden="true">→</span></Link>
    </article>
  );
}
