import { useState } from 'react';
import { experienceService } from '../../services/experienceService';
import { useApp } from '../../context/AppContext';
import { api } from '../../services/api';
import { backendEnabled } from '../../services/firebaseClient';

export default function HelpfulVoteBtn({ experienceId, initialVotes = 0 }) {
  const [votes, setVotes] = useState(null);
  const [pending, setPending] = useState(false);
  const voted = votes !== null;
  const { showToast } = useApp();

  const handleVote = async () => {
    if (voted || pending) return;
    setPending(true);
    try {
      const count = backendEnabled
        ? (await api('/experiences/' + encodeURIComponent(experienceId) + '/helpful', { method: 'PUT', authenticated: true })).helpfulVotes
        : experienceService.voteHelpful(experienceId);
      setVotes(backendEnabled ? count : Math.max(count, initialVotes + 1));
      showToast('Thanks for your vote!', 'success');
    } catch (error) {
      showToast(error.message, 'info');
    } finally {
      setPending(false);
    }
  };

  return (
    <button
      className={`helpful-btn ${voted ? 'voted' : ''}`}
      onClick={handleVote}
      disabled={voted || pending}
    >
      <svg width="15" height="15" fill={voted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
        <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14z"/>
        <path d="M7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>
      </svg>
      <span>Helpful ({votes ?? initialVotes})</span>
    </button>
  );
}
