import { useParams, Link } from 'react-router-dom';
import { connectService } from '../services/connectService';

export default function CandidateProfile() {
  const { id } = useParams();
  const candidate = connectService.getCandidateById(id);

  if (!candidate) {
    return (
      <main className="page-main">
        <div style={{ textAlign: 'center', padding: '4rem' }}>
          <h2>Candidate Not Found</h2>
          <Link to="/interview-connect" className="btn btn-outline" style={{ marginTop: '1rem' }}>Back to Connect</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="page-main">
      <div className="glass-panel" style={{ padding: '2.5rem', borderRadius: '18px', maxWidth: '800px', margin: '0 auto' }}>
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <img src={candidate.avatar} alt={candidate.name} style={{ width: '100px', height: '100px', borderRadius: '50%', border: '2px solid var(--accent-cyan)' }} />
          <div>
            <h1>{candidate.name}</h1>
            <div style={{ fontSize: '1.1rem', color: 'var(--accent-cyan)' }}>{candidate.company} — {candidate.role}</div>
            <div style={{ color: 'var(--text-muted)', marginTop: '0.25rem' }}>{candidate.interviewResult} · {candidate.interviewYear} Batch</div>
          </div>
        </div>
        <p style={{ marginTop: '1.5rem', lineHeight: 1.8 }}>{candidate.bio}</p>
        <div className="topic-chips" style={{ marginTop: '1rem' }}>
          {candidate.topics.map(t => <span key={t} className="topic-chip">{t}</span>)}
        </div>
        <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
          <Link to="/interview-connect" className="btn btn-primary">Book 1-on-1 Session</Link>
          <Link to="/interview-connect" className="btn btn-outline">Back to Catalog</Link>
        </div>
      </div>
    </main>
  );
}
