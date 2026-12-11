import { useState, useMemo } from 'react';
import { useLocation, useParams, Link } from 'react-router-dom';
import InterviewPattern from '../components/company/InterviewPattern';
import ExperienceCard from '../components/experience/ExperienceCard';
import { companies } from '../data/companies';
import { experienceService } from '../services/experienceService';
import { useApp } from '../context/AppContext';

export default function CompanyDetail() {
  const { slug } = useParams();
  const { state } = useLocation();
  const { toggleBookmark, isBookmarked, bookmarkStatus, showToast, reports } = useApp();

  const company = useMemo(() => {
    return companies.find(c => c.slug === slug || c.id === slug) || {
      id: slug,
      slug: slug,
      name: slug.charAt(0).toUpperCase() + slug.slice(1),
      category: 'Tech Enterprise',
      logo: 'https://cdn.svgporn.com/logos/aws.svg',
      accentColor: '#00D4FF',
      bgGradient: 'linear-gradient(135deg, rgba(0,212,255,0.15) 0%, rgba(13,21,36,0.8) 100%)',
      experienceCount: 450,
      avgDifficulty: 4.2,
      popularRoles: ['SDE Intern', 'SDE-1', 'Frontend Engineer'],
      topTopics: ['DSA', 'System Design', 'OOP'],
      pattern: [
        { label: 'DSA', percentage: 90 },
        { label: 'Technical', percentage: 80 },
        { label: 'Project', percentage: 70 },
        { label: 'HR / Fit', percentage: 65 }
      ],
      overview: 'Rigorous technical process focusing on problem solving, algorithms, and behavioral evaluation.'
    };
  }, [slug]);

  const [selectedRole, setSelectedRole] = useState('All Roles');
  const [activeTab, setActiveTab] = useState('overview');

  const bookmarked = isBookmarked('companies', company.id);
  const reportCount = experienceService.getExperiencesByCompany(company.slug, reports).length;
  const directorySearch = typeof state?.directorySearch === 'string' ? state.directorySearch : '';

  const companyExperiences = useMemo(() => {
    return experienceService.getExperiencesByCompanyAndRole(company.slug, selectedRole, reports);
  }, [company.slug, selectedRole, reports]);

  const questions = useMemo(() => {
    const baseline = (company.freqQuestions || []).map(q => ({
      title: q.title,
      difficulty: 'Medium',
      reports: q.reports || 25,
      platform: 'LeetCode',
      url: `https://leetcode.com/problemset/all/?search=${encodeURIComponent(q.title)}`
    }));
    return experienceService.getQuestionsByCompanyAndRole(company.slug, selectedRole, baseline, reports);
  }, [company, selectedRole, reports]);

  async function handleBookmark() {
    try {
      const added = await toggleBookmark('companies', company.id);
      if (added !== null) showToast(added ? `${company.name} saved.` : `${company.name} removed from bookmarks.`, added ? 'success' : 'info');
    } catch (error) {
      showToast(error.message, 'info');
    }
  }

  const rolesList = ['All Roles', ...(company.popularRoles || ['SDE Intern', 'SDE-1'])];
  const plannerParams = new URLSearchParams({ company: company.slug });
  if (selectedRole !== 'All Roles') plannerParams.set('role', selectedRole);
  const plannerPath = `/preparation?${plannerParams}`;

  return (
    <main className="company-guide">
      <Link className="company-guide-back" to={{ pathname: '/companies', search: directorySearch ? `?${directorySearch}` : '' }}>← Company directory</Link>
      {/* HEADER HERO */}
      <div className="company-hero-banner">
        <div className="company-hero-content">
          <div className="company-hero-left">
            <img src={company.logo} alt="" className="company-hero-logo" onError={e => e.currentTarget.hidden = true} />
            <div>
              <div className="company-hero-badge">{company.category}</div>
              <h1 className="company-hero-title">{company.name}</h1>
              <p className="company-hero-sub">
                {reportCount} candidate {reportCount === 1 ? 'report' : 'reports'} · Estimated difficulty {company.avgDifficulty}/5
              </p>
            </div>
          </div>
          <div className="company-hero-actions">
            <button type="button" className="btn-bookmark-large" aria-pressed={bookmarked} disabled={bookmarkStatus === 'loading'} onClick={handleBookmark}>
              <svg width="18" height="18" fill={bookmarked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
              </svg>
              Bookmark
            </button>
            <Link to={plannerPath} className="btn btn-primary">
              Open study planner →
            </Link>
          </div>
        </div>

        {/* ROLE CHIPS */}
        <div className="role-selector-bar" role="group" aria-label="Filter questions and reports by role">
          <span className="role-selector-label">Target role</span>
          <div className="role-chips">
            {rolesList.map(role => (
              <button
                key={role}
                type="button"
                aria-pressed={selectedRole === role}
                className={`role-chip ${selectedRole === role ? 'active' : ''}`}
                onClick={() => setSelectedRole(role)}
              >
                {role}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* TABS */}
      <div className="company-tabs-bar" role="group" aria-label="Company guide section">
        <button type="button" className="company-tab-btn" aria-pressed={activeTab === 'overview'} onClick={() => setActiveTab('overview')}>Overview</button>
        <button type="button" className="company-tab-btn" aria-pressed={activeTab === 'questions'} onClick={() => setActiveTab('questions')}>Questions ({questions.length})</button>
        <button type="button" className="company-tab-btn" aria-pressed={activeTab === 'experiences'} onClick={() => setActiveTab('experiences')}>Reports ({companyExperiences.length})</button>
      </div>

      <div className="company-guide-content" key={activeTab}>
        {activeTab === 'overview' && (
          <div className="company-overview-grid">
            <div className="company-guide-panel">
              <h3 className="section-label">Hiring Process Overview</h3>
              <p style={{ color: 'var(--text-main)', lineHeight: 1.8, fontSize: '1.05rem', marginBottom: '1.5rem' }}>
                {company.overview}
              </p>
              <h4 style={{ marginBottom: '0.75rem' }}>High-Frequency Topics</h4>
              <div className="topic-chips" style={{ marginBottom: '1.5rem' }}>
                {(company.topTopics || []).map(t => <span key={t} className="topic-chip">{t}</span>)}
              </div>
              <Link to={plannerPath} className="btn btn-outline">Build a study schedule →</Link>
            </div>

            <div className="company-guide-panel">
              <InterviewPattern pattern={company.pattern} />
            </div>
          </div>
        )}

        {activeTab === 'questions' && (
          <div className="company-questions-section">
            <h3 className="section-label" style={{ marginBottom: '1.5rem' }}>Most Reported Questions for {company.name} ({selectedRole})</h3>
            <div className="questions-list">
              {questions.map((q, idx) => (
                <div key={idx} className="question-row glass-panel">
                  <div className="q-rank">#{idx + 1}</div>
                  <div className="q-main">
                    <div className="q-title">{q.title}</div>
                    <div className="q-meta">
                      <span className="q-topic">{q.topic || 'DSA'}</span>
                      <span className="q-diff">{q.difficulty || 'Medium'}</span>
                      <span className="q-type">{q.platform || 'LeetCode'}</span>
                    </div>
                  </div>
                  <div className="q-frequency">
                    <span className="q-freq-val">{q.reports}</span>
                    <span className="q-freq-label">reports</span>
                  </div>
                  <a href={q.url} target="_blank" rel="noopener noreferrer" className="btn-solve-now">
                    Solve
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'experiences' && (
          <div className="company-experiences-section">
            <div className="company-reports-heading">
              <h3 className="section-label">Candidate Experiences ({companyExperiences.length})</h3>
              <Link to="/submit" className="btn btn-outline btn-sm">+ Share Experience</Link>
            </div>
            <div className="experiences-grid">
              {companyExperiences.map(exp => (
                <ExperienceCard key={exp.id} experience={exp} />
              ))}
            </div>
            {!companyExperiences.length && (
              <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                {selectedRole === 'All Roles' ? 'No candidate reports for this company yet.' : `No candidate reports for ${selectedRole} yet.`}
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
