export default function CatalogFilters({ label, search, placeholder, fields, onChange }) {
  return (
    <div className="directory-controls catalog-controls">
      <label className="directory-search">
        <span>{label}</span>
        <span className="directory-search-field">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="m16 16 4 4" strokeLinecap="round" />
          </svg>
          <input type="search" value={search} placeholder={placeholder} onChange={event => onChange('q', event.target.value)} />
        </span>
      </label>
      {fields.map(({ name, label: fieldLabel, value, options, allLabel }) => (
        <label className="directory-sort" key={name}>
          <span>{fieldLabel}</span>
          <select value={value} onChange={event => onChange(name, event.target.value)}>
            <option value="">{allLabel}</option>
            {options.map(option => <option key={option}>{option}</option>)}
          </select>
        </label>
      ))}
    </div>
  );
}
