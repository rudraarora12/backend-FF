import { useState } from 'react';
import PageHeading from '../components/layout/PageHeading';
import { useApp } from '../context/AppContext';
import { adminQueue } from '../data/users';
import useAccountData from '../hooks/useAccountData';
import { api } from '../services/api';
import { backendEnabled } from '../services/firebaseClient';

export default function Admin() {
  const { user, showToast, applyModeration } = useApp();
  const remoteQueue = useAccountData('/admin/experiences');
  const [changes, setChanges] = useState({});
  const [saving, setSaving] = useState(null);
  const reports = backendEnabled ? remoteQueue.data || [] : adminQueue;
  const getStatus = report => changes[user?.id]?.[report.id] || report.moderationStatus || report.status || 'Approved';

  async function updateStatus(id, status) {
    if (saving) return;
    setSaving(id);
    try {
      if (backendEnabled) {
        const report = await api('/admin/experiences/' + encodeURIComponent(id) + '/status', {
          method: 'PUT', authenticated: true, body: { status },
        });
        applyModeration(report);
      }
      setChanges(previous => ({ ...previous, [user?.id]: { ...previous[user?.id], [id]: status } }));
    } catch (error) {
      showToast(error.message, 'info');
    } finally {
      setSaving(null);
    }
  }

  return (
    <main className="company-directory">
      <PageHeading title="Report moderation" description={backendEnabled
        ? 'Flag a submitted report to hide it from the public directory or approve it to restore it.'
        : 'Try the moderation controls using sample reports.'}
      />
      {remoteQueue.pending && <p role="status">Loading reports…</p>}
      {remoteQueue.error && <p className="directory-empty" role="alert">{remoteQueue.error}</p>}
      {!reports.length && !remoteQueue.pending && !remoteQueue.error && <p className="directory-empty">No reports to moderate.</p>}
      {reports.length > 0 && (
        <ul className="catalog-question-list">
          {reports.map(report => (
            <li key={report.id} className="dash-panel">
              <div className="dash-panel-heading">
                <div>
                  <h2>{report.title || report.role}</h2>
                  <p className="catalog-caption">{report.companyName || report.company} · {report.authorName || report.submittedBy} · {report.createdAt?.slice(0, 10) || report.date}</p>
                </div>
                <span className="catalog-chip">{getStatus(report)}</span>
              </div>
              {report.rounds?.length > 0 && (
                <details>
                  <summary>Read submitted rounds</summary>
                  {report.rounds.map((round, index) => <p className="catalog-description" key={index}>{round.type}: {round.questions || round.topics || 'No questions entered'}</p>)}
                  {report.prepAdvice && <p className="catalog-description">{report.prepAdvice}</p>}
                </details>
              )}
              <div className="directory-filter-row" style={{ justifyContent: 'start', marginTop: '0.65rem' }}>
                <button type="button" disabled={Boolean(saving) || getStatus(report) === 'Approved'} onClick={() => updateStatus(report.id, 'Approved')}>Approve</button>
                <button type="button" disabled={Boolean(saving) || getStatus(report) === 'Flagged'} onClick={() => updateStatus(report.id, 'Flagged')}>Flag</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
