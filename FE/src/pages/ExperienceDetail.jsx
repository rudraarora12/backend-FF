import { useEffect, useState } from 'react';
import { useLocation, useParams, Link } from 'react-router-dom';
import ExperienceRound from '../components/experience/ExperienceRound';
import HelpfulVoteBtn from '../components/experience/HelpfulVoteBtn';
import PageHeading from '../components/layout/PageHeading';
import { useApp } from '../context/AppContext';
import { api } from '../services/api';
import { backendEnabled } from '../services/firebaseClient';

export default function ExperienceDetail() {
  const { id } = useParams();
  const { state } = useLocation();
  const { reports } = useApp();
  const [lookup, setLookup] = useState(null);
  const reportsPath = { pathname: '/experiences', search: typeof state?.reportSearch === 'string' ? state.reportSearch : '' };
  const result = lookup?.id === id ? lookup : null;
  const exp = result?.missing ? null : result?.report || reports.find(report => report.id === id);

  useEffect(() => {
    if (!backendEnabled) return;
    const controller = new AbortController();
    api('/experiences/' + encodeURIComponent(id), { signal: controller.signal }).then(report => {
      if (!controller.signal.aborted) setLookup({ id, report });
    }).catch(error => {
      if (!controller.signal.aborted) setLookup({ id, error: error.message, missing: error.status === 404 });
    });
    return () => controller.abort();
  }, [id]);

  if (!exp) {
    if (backendEnabled && !result) return <main className="company-directory" role="status">Loading interview report…</main>;
    return (
      <main className="company-directory">
        <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
          <h2>{result?.error || 'Experience not found'}</h2>
          <Link to="/experiences" className="btn btn-outline" style={{ marginTop: '1rem' }}>Back to Experiences</Link>
        </div>
      </main>
    );
  }

  const paragraphs = (exp.fullStory || exp.summary || exp.candidateExperience || '').split('\n\n').filter(paragraph => paragraph.trim());

  return (
    <main className="company-directory report-detail-page">
      <Link to={reportsPath} className="company-guide-back">← Interview experiences</Link>
      <PageHeading title={`${exp.companyName || exp.company} · ${exp.role}`} description={`${exp.year} · ${exp.result} · ${exp.roundsCount || (exp.rounds || []).length} rounds · Difficulty ${exp.difficulty}/5`} />

      <section className="dash-panel">
        <div className="report-detail-content">
          <p className="catalog-caption">{[exp.authorName, exp.authorCollege].filter(Boolean).join(' · ')}</p>
          <ul className="catalog-tags" aria-label="Interview topics">
            {(exp.topTopics || exp.topics || []).map(topic => <li key={topic}>{topic}</li>)}
          </ul>
          {paragraphs.length > 0 && <h2>Full story</h2>}
          {paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph.split(/\*\*(.+?)\*\*/g).map((part, partIndex) =>
              partIndex % 2 ? <strong key={partIndex}>{part}</strong> : part
            )}</p>
          ))}

          {exp.rounds && exp.rounds.length > 0 && (
            <div style={{ marginTop: '2.5rem' }}>
              <h2 style={{ marginBottom: '1.25rem' }}>Round Breakdown</h2>
              {exp.rounds.map((round, i) => <ExperienceRound key={i} round={round} index={i} />)}
            </div>
          )}

          {exp.prepAdvice && (
            <div className="prep-advice-box glass-panel" style={{ marginTop: '2.5rem' }}>
              <h3 style={{ marginBottom: '0.75rem' }}>💡 Preparation Advice</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>{exp.prepAdvice}</p>
            </div>
          )}

          <div style={{ marginTop: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <HelpfulVoteBtn key={exp.id} experienceId={exp.id} initialVotes={exp.helpfulVotes || 0} />
            <Link to={`/preparation?company=${exp.companySlug}`} className="btn btn-outline">Start Prep for {exp.companyName || exp.company}</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
