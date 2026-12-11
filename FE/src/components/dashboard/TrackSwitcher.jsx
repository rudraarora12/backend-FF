export default function TrackSwitcher({ companies, activeSlug, onChange }) {
  return (
    <div className="track-tabs" role="group" aria-label="Select company track">
      {Object.entries(companies).map(([slug, data]) => (
        <button
          key={slug}
          type="button"
          aria-pressed={activeSlug === slug}
          className={`track-tab ${activeSlug === slug ? 'active' : ''}`}
          onClick={() => onChange(slug)}
        >
          {data.name}
        </button>
      ))}
    </div>
  );
}
