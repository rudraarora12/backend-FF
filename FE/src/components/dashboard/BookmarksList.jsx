import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { companies } from '../../data/companies';

export default function BookmarksList() {
  const { user, toggleBookmark, bookmarkStatus, showToast } = useApp();
  const bookmarkedIds = user?.bookmarks?.companies || [];
  const bookmarkedCompanies = companies.filter(c => bookmarkedIds.includes(c.id));

  const handleRemove = async (id, name) => {
    try {
      if (await toggleBookmark('companies', id) === false) showToast(`${name} removed from bookmarks.`, 'info');
    } catch (error) {
      showToast(error.message, 'info');
    }
  };

  if (bookmarkStatus !== 'ready') {
    return (
      <div className="bookmarks-panel dash-panel">
        <h2>Saved companies</h2>
        <p className="dash-activity-note" role="status">
          {bookmarkStatus === 'loading' ? 'Loading saved companies…' : 'Saved companies could not load. Refresh to try again.'}
        </p>
      </div>
    );
  }

  if (!bookmarkedCompanies.length) {
    return (
      <div className="bookmarks-panel dash-panel">
        <h2>Saved companies</h2>
        <p className="dash-activity-note">Bookmark a company to find it here.</p>
        <Link to="/companies" className="dash-link">Explore companies ↗</Link>
      </div>
    );
  }

  return (
    <div className="bookmarks-panel dash-panel">
      <h2>Saved companies</h2>
      <div className="bookmarks-list">
        {bookmarkedCompanies.map(c => (
          <div key={c.id} className="bookmark-item">
            <span className="bookmark-mark" aria-hidden="true">{c.name[0]}</span>
            <div className="bookmark-info">
              <Link to={`/company/${c.slug}`} className="bookmark-name">{c.name}</Link>
              <span className="bookmark-sub">{c.category}</span>
            </div>
            <button type="button" className="dash-remove-bookmark" aria-label={'Remove ' + c.name + ' bookmark'} onClick={() => handleRemove(c.id, c.name)}>
              <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
              </svg>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
