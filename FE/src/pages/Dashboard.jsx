import { useState } from 'react';
import { Link } from 'react-router-dom';
import TrackSwitcher from '../components/dashboard/TrackSwitcher';
import PracticeTable from '../components/dashboard/PracticeTable';
import Heatmap from '../components/dashboard/Heatmap';
import BookmarksList from '../components/dashboard/BookmarksList';
import BookingList from '../components/dashboard/BookingList';
import { backendEnabled } from '../services/firebaseClient';
import PageHeading from '../components/layout/PageHeading';
import { DASH_COMPANIES, DEFAULT_PRACTICE_PROBLEMS } from '../data/dashboard';
import { useApp } from '../context/AppContext';

function readPracticeBacklog() {
  try {
    const saved = JSON.parse(localStorage.getItem('ii_dash_practice_problems'));
    if (Array.isArray(saved)) return saved;
  } catch {
    // Fall through to the bundled backlog when browser storage is unavailable.
  }
  return DEFAULT_PRACTICE_PROBLEMS;
}

export default function Dashboard() {
  const { user, bookmarkStatus } = useApp();
  const [activeSlug, setActiveSlug] = useState('amazon');
  const [problems] = useState(readPracticeBacklog);
  const track = DASH_COMPANIES[activeSlug];
  const solved = problems.filter(problem => problem.status === 'solved').length;
  const savedCompanies = user?.bookmarks?.companies?.length ?? 0;
  const firstName = user?.name?.trim().split(/\s+/)[0];

  return (
    <main className="company-directory dashboard-page">
      <PageHeading title="Preparation dashboard" description={`${firstName ? `Welcome back, ${firstName}.` : 'Welcome back.'} Pick a track or jump into your backlog.`}>
        <Link to="/preparation" className="btn btn-primary">Open study planner <span aria-hidden="true">→</span></Link>
      </PageHeading>

      <dl className="dash-summary">
        <div><dt>Practice solved</dt><dd>{solved}<span> / {problems.length}</span></dd></div>
        <div><dt>Saved companies</dt><dd>{bookmarkStatus === 'ready' ? savedCompanies : '—'}</dd></div>
        <div><dt>Demo track progress</dt><dd>{track.progressPct}<span>%</span></dd></div>
      </dl>

      <div className="dash-layout">
        <div className="dash-primary">
          <section className="dash-panel" aria-labelledby="track-title">
            <header className="dash-panel-heading">
              <h2 id="track-title">Company tracks</h2>
              <span className="dash-label">Sample data</span>
            </header>
            <TrackSwitcher companies={DASH_COMPANIES} activeSlug={activeSlug} onChange={setActiveSlug} />
            <div className="dash-track-content" key={activeSlug}>
              <div className="dash-panel-heading dash-track-heading">
                <div><h3>{track.name}</h3><p>{track.role}</p></div>
                <Link to={'/company/' + activeSlug} className="dash-link">Company guide ↗</Link>
              </div>
              <progress className="dash-meter" aria-label={track.name + ' demo progress'} value={track.progressPct} max={100} />
              <div className="dash-next">
                <p className="dash-label">Up next</p>
                <h3>{track.upNextTitle}</h3>
                <p>{track.upNextDesc}</p>
                <a href={track.solveUrl} target="_blank" rel="noreferrer" className="dash-link">Open practice problem ↗</a>
              </div>
            </div>
          </section>

          <section className="dash-panel" aria-labelledby="backlog-title">
            <header className="dash-panel-heading">
              <h2 id="backlog-title">Practice backlog</h2>
              <Link to="/questions" className="dash-link">Question bank ↗</Link>
            </header>
            <PracticeTable problems={problems} />
          </section>
        </div>

        <aside className="dash-sidebar" aria-label="Activity and bookmarks">
          <Heatmap />
          <BookmarksList />
          <BookingList />
          {backendEnabled && <Link to="/profile" className="dash-panel dash-share">Student profile <span aria-hidden="true">↗</span></Link>}
          <Link to="/submit" className="dash-panel dash-share">Share an interview experience <span aria-hidden="true">↗</span></Link>
        </aside>
      </div>
    </main>
  );
}
