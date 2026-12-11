export default function PageHeading({ title, description, children }) {
  return (
    <header className="directory-heading">
      <div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {children}
    </header>
  );
}
