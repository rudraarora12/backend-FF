import { useSearchParams } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { experienceService } from '../../services/experienceService';
import CompanyCard from './CompanyCard';

const sortLabels = {
  name: 'Name A–Z',
  reports: 'Most reports',
  difficulty: 'Highest difficulty',
};

function normalize(value) {
  return value.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

export default function CompanyGrid({ companies }) {
  const [params, setParams] = useSearchParams();
  const { user, reports, bookmarkStatus } = useApp();
  const categories = [...new Set(companies.map(company => company.category))].sort();
  const saved = new Set(user?.bookmarks?.companies ?? []);
  const search = params.get('q') ?? '';
  const category = params.get('category');
  const activeCategory = categories.includes(category) ? category : '';
  const savedOnly = params.get('saved') === '1';
  const savedStatusMessage = bookmarkStatus === 'loading' ? 'Loading saved companies…' : 'Saved companies could not load. Refresh to try again.';
  const showSavedStatus = savedOnly && bookmarkStatus !== 'ready';
  const sort = params.get('sort') || 'name';
  const sortBy = Object.hasOwn(sortLabels, sort) ? sort : 'name';
  const words = normalize(search).split(' ').filter(Boolean);

  const results = companies
    .filter(company => {
      if (activeCategory && company.category !== activeCategory) return false;
      if (savedOnly && !saved.has(company.id)) return false;
      const fields = [company.name, company.category, ...company.topTopics, ...company.popularRoles];
      const searchable = normalize(fields.join(' '));
      return words.every(word => searchable.includes(word));
    })
    .map(company => ({
      company,
      reportCount: experienceService.getExperiencesByCompany(company.slug, reports).length,
    }))
    .sort((left, right) => {
      const byName = left.company.name.localeCompare(right.company.name);
      if (sortBy === 'reports') return right.reportCount - left.reportCount || byName;
      if (sortBy === 'difficulty') return right.company.avgDifficulty - left.company.avgDifficulty || byName;
      return byName;
    });

  function setFilter(name, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(name, value);
    else next.delete(name);
    setParams(next, { replace: true });
  }

  function clearFilters() {
    setParams({}, { replace: true });
  }

  const hasFilters = Boolean(search || activeCategory || savedOnly || sortBy !== 'name');

  return (
    <section aria-label="Company directory">
      <div className="directory-controls">
        <div className="directory-search-row">
          <label className="directory-search">
            <span>Search companies</span>
            <span className="directory-search-field">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                <circle cx="10.5" cy="10.5" r="6.5" />
                <path d="m16 16 4 4" strokeLinecap="round" />
              </svg>
              <input type="search" placeholder="Company, role, or interview topic" value={search} onChange={event => setFilter('q', event.target.value)} />
            </span>
          </label>
          <label className="directory-sort">
            <span>Sort by</span>
            <select value={sortBy} onChange={event => setFilter('sort', event.target.value === 'name' ? '' : event.target.value)}>
              {Object.entries(sortLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </label>
        </div>

        <div className="directory-filter-row">
          <div className="directory-categories" role="group" aria-label="Company category">
            <button type="button" aria-pressed={!activeCategory} onClick={() => setFilter('category', '')}>All categories</button>
            {categories.map(item => (
              <button type="button" key={item} aria-pressed={item === activeCategory} onClick={() => setFilter('category', item)}>{item}</button>
            ))}
          </div>
          <button type="button" className="directory-saved" aria-pressed={savedOnly} onClick={() => setFilter('saved', savedOnly ? '' : '1')}>
            Saved only <span>{bookmarkStatus === 'ready' ? companies.filter(company => saved.has(company.id)).length : '…'}</span>
          </button>
        </div>
      </div>

      <div className="directory-results-heading">
        <p role="status">{showSavedStatus ? savedStatusMessage : results.length + ' of ' + companies.length + ' companies'}</p>
        {hasFilters && <button type="button" onClick={clearFilters}>Reset filters</button>}
      </div>

      {!showSavedStatus && (results.length ? (
        <ul className="directory-grid">
          {results.map(({ company, reportCount }) => (
            <li key={company.id}>
              <CompanyCard company={company} reportCount={reportCount} directorySearch={params.toString()} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="directory-empty">
          <h2>{savedOnly && !saved.size ? 'No saved companies yet' : 'No companies match these filters'}</h2>
          <p>{savedOnly && !saved.size ? 'Bookmark a company to add it to your shortlist.' : 'Try a different search or reset the filters to see every company.'}</p>
          <button type="button" className="btn btn-primary" onClick={clearFilters}>Show all companies</button>
        </div>
      ))}
    </section>
  );
}
