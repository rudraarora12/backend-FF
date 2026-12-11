import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import StepIndicator from '../components/submit/StepIndicator';
import RoundBuilder from '../components/submit/RoundBuilder';
import { useApp } from '../context/AppContext';
import { backendEnabled } from '../services/firebaseClient';

export default function Submit() {
  const navigate = useNavigate();
  const { showToast, createExperience } = useApp();
  const [step, setStep] = useState(1);
  const [publishing, setPublishing] = useState(false);

  const [formData, setFormData] = useState(() => backendEnabled ? {
    company: '', role: '', year: new Date().getFullYear(), location: '', channel: 'On-Campus Drive',
    result: 'Selected', difficulty: 3, ctc: '', prepAdvice: '', anonymous: false,
    rounds: [{ type: 'Online Assessment (OA)', duration: '', difficulty: 'Medium', topics: '', questions: '' }],
  } : {
    company: 'Amazon',
    role: 'SDE-1 (Full Time)',
    year: 2026,
    location: 'Bangalore, India',
    channel: 'On-Campus Drive',
    result: 'Selected',
    difficulty: 4,
    ctc: '₹45 LPA',
    rounds: [
      {
        type: 'Online Assessment (OA)',
        duration: '90 min',
        difficulty: 'Medium',
        topics: 'Arrays, Graphs, Sliding Window',
        questions: 'Two Sum Variant, Number of Islands'
      },
      {
        type: 'Technical Round 1 (DSA & Coding)',
        duration: '60 min',
        difficulty: 'Hard',
        topics: 'Linked Lists & Dynamic Programming',
        questions: 'Reverse Nodes in k-Group'
      }
    ],
    prepAdvice: 'Focus on Trees, Graphs, and practice explaining your code aloud using STAR method.',
    anonymous: false
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (step !== 3 || publishing) return;
    setPublishing(true);
    try {
      const saved = await createExperience(formData);
      showToast('Interview report published.', 'success');
      navigate(`/experience/${saved.id}`);
    } catch (error) {
      showToast(error.message, 'info');
    } finally {
      setPublishing(false);
    }
  };

  function goToRounds() {
    if (!formData.company.trim() || !formData.role.trim() || formData.year < 1900 || formData.year > 2100) {
      showToast('Enter a company, role, and valid interview year.', 'info');
      return;
    }
    setStep(2);
  }

  return (
    <main className="page-main submit-page">
      <section className="page-hero">
        <h1 className="page-title">Share Your Interview Experience</h1>
        <p className="page-sub">Help fellow students crack their dream companies. Your submission contributes to our community topic weights and predictive questions.</p>
      </section>

      <div className="submit-container glass-panel">
        <StepIndicator currentStep={step} totalSteps={3} />

        <form onSubmit={handleSubmit}>
          {step === 1 && (
            <div className="step-content">
              <h3>Step 1: Company & Role Details</h3>
              <div className="form-group">
                <label htmlFor="report-company">Company name</label>
                <input id="report-company" type="text" className="form-input" value={formData.company} onChange={e => setFormData({ ...formData, company: e.target.value })} maxLength={100} required />
              </div>
              <div className="form-group">
                <label htmlFor="report-role">Role</label>
                <input id="report-role" type="text" className="form-input" value={formData.role} onChange={e => setFormData({ ...formData, role: e.target.value })} maxLength={120} required />
              </div>
              <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label>Year</label>
                  <input type="number" className="form-input" value={formData.year} onChange={e => setFormData({ ...formData, year: Number(e.target.value) })} required />
                </div>
                <div className="form-group">
                  <label>Result</label>
                  <select className="form-input" value={formData.result} onChange={e => setFormData({ ...formData, result: e.target.value })}>
                    <option>Selected</option>
                    <option>Rejected</option>
                    <option>On Hold</option>
                  </select>
                </div>
              </div>
              <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label>Channel</label>
                  <select className="form-input" value={formData.channel} onChange={e => setFormData({ ...formData, channel: e.target.value })}>
                    <option>On-Campus Drive</option>
                    <option>Off-Campus Referral</option>
                    <option>Career Portal</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Overall Difficulty (1-5)</label>
                  <select className="form-input" value={formData.difficulty} onChange={e => setFormData({ ...formData, difficulty: Number(e.target.value) })}>
                    <option value={1}>1 - Very Easy</option>
                    <option value={2}>2 - Easy</option>
                    <option value={3}>3 - Medium</option>
                    <option value={4}>4 - Hard</option>
                    <option value={5}>5 - Very Hard</option>
                  </select>
                </div>
              </div>
              <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-primary" onClick={goToRounds}>Next: Rounds Breakdown →</button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="step-content">
              <h3>Step 2: Interview Rounds & Questions Asked</h3>
              <RoundBuilder rounds={formData.rounds} onChange={rounds => setFormData({ ...formData, rounds })} />
              <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'space-between' }}>
                <button type="button" className="btn btn-outline" onClick={() => setStep(1)}>← Back</button>
                <button type="button" className="btn btn-primary" onClick={() => setStep(3)}>Next: Advice & Review →</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="step-content">
              <h3>Step 3: Preparation Advice & Publish</h3>
              <div className="form-group">
                <label>Key Advice for Future Candidates</label>
                <textarea
                  className="form-input" rows={4}
                  value={formData.prepAdvice}
                  onChange={e => setFormData({ ...formData, prepAdvice: e.target.value })}
                  placeholder="Share tips on what to focus on, topics that carried high weight, or interview traps..."
                />
              </div>
              <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1rem' }}>
                <input
                  type="checkbox" id="anon-check"
                  checked={formData.anonymous}
                  onChange={e => setFormData({ ...formData, anonymous: e.target.checked })}
                />
                <label htmlFor="anon-check" style={{ cursor: 'pointer', margin: 0 }}>Post anonymously (hides your name & college)</label>
              </div>
              <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'space-between' }}>
                <button type="button" className="btn btn-outline" onClick={() => setStep(2)}>← Back</button>
                <button type="submit" className="btn btn-primary btn-lg" disabled={publishing}>{publishing ? 'Publishing…' : 'Publish experience'}</button>
              </div>
            </div>
          )}
        </form>
      </div>
    </main>
  );
}
