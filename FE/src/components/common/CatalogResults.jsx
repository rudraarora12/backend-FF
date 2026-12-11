export default function CatalogResults({ count, total, label, hasFilters, onReset, children }) {
  return (
    <>
      <div className="directory-results-heading">
        <p role="status">{count} of {total} {label}</p>
        {hasFilters && <button type="button" onClick={onReset}>Reset filters</button>}
      </div>
      {count > 0 ? children : (
        <div className="directory-empty">
          <h2>{hasFilters ? 'No results match these filters' : 'No ' + label + ' available yet'}</h2>
          {hasFilters && (
            <>
              <p>Try a different search or clear your filters.</p>
              <button type="button" className="btn btn-primary" onClick={onReset}>Clear filters</button>
            </>
          )}
        </div>
      )}
    </>
  );
}
