import { Link } from 'react-router-dom';
import OrbitScene from '../effects/OrbitScene';

export default function AuthLayout({ title, description, switchPrompt, switchPath, switchLabel, children }) {
  return (
    <main className="account-page">
      <div className="account-shell">
        <aside className="account-visual">
          <div className="account-visual-copy">
            <Link to="/" className="account-home">← Interview Intelligence</Link>
            <p>A clearer path to your next interview.</p>
            <span>Company guides, practice questions, and study plans in one place.</span>
          </div>
          <OrbitScene />
        </aside>

        <section className="account-panel" aria-labelledby="account-heading">
          <header>
            <h1 id="account-heading">{title}</h1>
            <p>{description}</p>
          </header>
          {children}
          <p className="account-switch">{switchPrompt} <Link to={switchPath}>{switchLabel}</Link></p>
        </section>
      </div>
    </main>
  );
}
