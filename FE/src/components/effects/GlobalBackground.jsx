const contourIndices = Array.from({ length: 30 }, (_, index) => index);

export default function GlobalBackground() {
  return (
    <div className="terrain-background" aria-hidden="true">
      <div className="terrain-glow" />
      <div className="terrain-field">
        {contourIndices.map(index => (
          <span className="terrain-line" key={index} style={{ '--contour-index': index }} />
        ))}
      </div>
    </div>
  );
}
