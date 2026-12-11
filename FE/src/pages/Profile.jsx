import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { experienceService } from '../services/experienceService';
import useAccountData from '../hooks/useAccountData';
import { backendEnabled } from '../services/firebaseClient';

export default function Profile() {
  const { user } = useApp();
  const personalReports = useAccountData('/me/experiences');
  const myExperiences = backendEnabled ? personalReports.data || [] : experienceService.getUserExperiences(user?.id);

  return (
    <main className="company-directory">
      <section className="page-hero profile-hero">
        <div className="profile-avatar-wrap">
          {user?.avatar && <img src={user.avatar} alt="" className="profile-avatar" />}
        </div>
        <div className="profile-info">
          <h1 className="profile-name">{user?.name || 'Student profile'}</h1>
          <div className="profile-sub">{[user?.college, user?.degree].filter(Boolean).join(' · ')}</div>
          {user?.graduationYear && <div className="profile-sub">Class of {user.graduationYear}</div>}
          <div className="profile-stats">
            <span>{myExperiences.length} Experiences Shared</span>
            {!backendEnabled && <span>{user?.helpfulVotes || 0} Helpful Votes</span>}
            <span>{(user?.bookmarks?.companies || []).length} Bookmarks</span>
          </div>
        </div>
      </section>
      <section className="section">
        <h2 style={{ marginBottom: '1.5rem' }}>My Shared Experiences</h2>
        {myExperiences.slice(0, 5).map(exp => (
          <div key={exp.id} className="glass-panel" style={{ padding: '1.25rem', marginBottom: '1rem', borderRadius: '14px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <strong>{exp.companyName || exp.company}</strong> — {exp.role}
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>{exp.year} · {exp.result}</div>
              </div>
              {exp.moderationStatus === 'Flagged' ? <span>Hidden by moderation</span> : <Link to={`/experience/${exp.id}`} className="btn btn-outline btn-sm">View</Link>}
            </div>
          </div>
        ))}
        {personalReports.pending && <p role="status">Loading your reports…</p>}
        {personalReports.error && <p role="alert">{personalReports.error}</p>}
        {!myExperiences.length && !personalReports.pending && !personalReports.error && <p>No experiences shared yet. <Link to="/submit">Share your first experience!</Link></p>}
      </section>
    </main>
  );
}
