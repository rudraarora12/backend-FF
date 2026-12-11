import { useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import PageHeading from '../components/layout/PageHeading';
import PrepDay from '../components/preparation/PrepDay';
import PrepProgress from '../components/preparation/PrepProgress';
import PomodoroTimer from '../components/preparation/PomodoroTimer';
import { PREP_COMPANIES, PREP_ROLES, generateSchedule } from '../data/preparation';
import { useApp } from '../context/AppContext';
import useAccountData from '../hooks/useAccountData';
import { api } from '../services/api';
import { backendEnabled } from '../services/firebaseClient';

const dayFilters = { all: 'All days', pending: 'Pending', completed: 'Completed', high: 'High priority' };

function readCompletions(storageKey) {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function calendarDate(date) {
  const [year, month, day] = date.split('-').map(Number);
  return Date.UTC(year, month - 1, day);
}

export default function Preparation() {
  const [searchParams] = useSearchParams();
  const { search } = useLocation();
  const { user, showToast } = useApp();
  const cloudPlans = useAccountData('/me/plans');
  const [companySlug, setCompanySlug] = useState(() => {
    const requested = searchParams.get('company') || searchParams.get('slug');
    return PREP_COMPANIES.find(company => company.slug === requested)?.slug || PREP_COMPANIES[0].slug;
  });
  const [role, setRole] = useState(() => searchParams.get('role') || PREP_ROLES[0]);
  const [days, setDays] = useState(14);
  const [level, setLevel] = useState('intermediate');
  const [interviewDate, setInterviewDate] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [expandedDays, setExpandedDays] = useState([1]);
  const [planCompletions, setPlanCompletions] = useState({});
  const [saving, setSaving] = useState(false);

  const company = PREP_COMPANIES.find(item => item.slug === companySlug);
  const schedule = generateSchedule(days, level);
  const storageKey = `ii_prep_v2_${companySlug}_${role}_${days}`;
  const cacheKey = backendEnabled ? `${user?.id}/${storageKey}` : storageKey;
  const exerciseStorageKey = storageKey + '_exercises';
  const savedPlan = backendEnabled ? cloudPlans.data?.find(record => record.plan === storageKey) : {
    completedDays: readCompletions(storageKey),
    completedExercises: readCompletions(exerciseStorageKey),
  };
  const progress = planCompletions[cacheKey] ?? savedPlan;
  const completedDays = new Set(progress?.completedDays);
  const completedExercises = progress?.completedExercises ?? [];
  const completionDisabled = saving || (backendEnabled && (!user || !cloudPlans.data));
  const completedCount = schedule.filter(mission => completedDays.has(mission.day)).length;
  const visibleDays = schedule.filter(mission => {
    if (activeFilter === 'pending') return !completedDays.has(mission.day);
    if (activeFilter === 'completed') return completedDays.has(mission.day);
    if (activeFilter === 'high') return mission.priority === 'high';
    return true;
  });
  const today = new Date();
  const todayUtc = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  const daysLeft = interviewDate ? (calendarDate(interviewDate) - todayUtc) / 86400000 : null;

  async function saveCompletion(day, completed, exerciseUrl) {
    if (completionDisabled) return;
    if (backendEnabled) {
      setSaving(true);
      try {
        const path = exerciseUrl ? '/me/plans/exercise' : '/me/plans/day';
        const result = await api(path, {
          method: 'PUT', authenticated: true,
          body: { company: companySlug, role, duration: days, day, completed, exerciseUrl },
        });
        setPlanCompletions(previous => ({ ...previous, [cacheKey]: result }));
      } catch (error) {
        showToast(error.message, 'info');
      } finally {
        setSaving(false);
      }
      return;
    }

    const next = { completedDays: [...completedDays], completedExercises };
    if (exerciseUrl) {
      next.completedExercises = completedExercises.filter(exercise => exercise.day !== day || exercise.url !== exerciseUrl);
      if (completed) next.completedExercises.push({ day, url: exerciseUrl });
    } else {
      if (completed) completedDays.add(day);
      else completedDays.delete(day);
      next.completedDays = [...completedDays];
    }
    setPlanCompletions(previous => ({ ...previous, [cacheKey]: next }));
    try {
      if (exerciseUrl) localStorage.setItem(exerciseStorageKey, JSON.stringify(next.completedExercises));
      else localStorage.setItem(storageKey, JSON.stringify(next.completedDays));
    } catch {
      showToast('Progress is available for this visit. Browser storage is unavailable.', 'info');
    }
  }

  function toggleExpand(day) {
    setExpandedDays(previous => previous.includes(day) ? previous.filter(item => item !== day) : [...previous, day]);
  }

  return (
    <main className="company-directory planner-page">
      <PageHeading title="Study planner" description="Choose your target, set a pace, and work through a daily interview prep schedule." />
      <section className="directory-controls" aria-label="Plan settings">
        <div className="planner-controls">
          <label className="directory-sort">
            <span>Company</span>
            <select value={companySlug} onChange={event => setCompanySlug(event.target.value)}>
              {PREP_COMPANIES.map(item => <option value={item.slug} key={item.slug}>{item.name}</option>)}
            </select>
          </label>
          <label className="directory-sort">
            <span>Target role</span>
            <select value={role} onChange={event => setRole(event.target.value)}>
              {!PREP_ROLES.includes(role) && <option>{role}</option>}
              {PREP_ROLES.map(item => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label className="directory-sort">
            <span>Plan length</span>
            <select value={days} onChange={event => setDays(Number(event.target.value))}>
              <option value={7}>7 days</option>
              <option value={14}>14 days</option>
              <option value={30}>30 days</option>
            </select>
          </label>
          <label className="directory-sort">
            <span>Pace</span>
            <select value={level} onChange={event => setLevel(event.target.value)}>
              <option value="beginner">Beginner (~2 h/day)</option>
              <option value="intermediate">Intermediate (~2.5 h/day)</option>
              <option value="advanced">Advanced (~3.5 h/day)</option>
            </select>
          </label>
          <label className="directory-sort">
            <span>Interview date</span>
            <input type="date" value={interviewDate} onChange={event => setInterviewDate(event.target.value)} />
          </label>
        </div>
      </section>

      <div className="planner-layout">
        <section aria-labelledby="planner-schedule-heading">
          <header className="planner-schedule-heading">
            <div>
              <h2 id="planner-schedule-heading">{days}-day {company.name} plan</h2>
              <p>{role} · {visibleDays.length} of {days} days shown</p>
            </div>
            <div className="directory-filter-row" role="group" aria-label="Filter schedule">
              {Object.entries(dayFilters).map(([value, label]) => (
                <button type="button" key={value} aria-pressed={activeFilter === value} onClick={() => setActiveFilter(value)}>{label}</button>
              ))}
            </div>
          </header>
          {visibleDays.length ? (
            <ol className="planner-days" key={storageKey}>
              {visibleDays.map(mission => (
                <li key={mission.day}>
                  <PrepDay
                    mission={mission}
                    isCompleted={completedDays.has(mission.day)}
                    isExpanded={expandedDays.includes(mission.day)}
                    completedExercises={completedExercises.filter(exercise => exercise.day === mission.day)}
                    completionDisabled={completionDisabled}
                    onToggleComplete={completed => saveCompletion(mission.day, completed)}
                    onToggleExercise={(url, completed) => saveCompletion(mission.day, completed, url)}
                    onToggleExpand={() => toggleExpand(mission.day)}
                  />
                </li>
              ))}
            </ol>
          ) : <p className="directory-empty">No days match this filter.</p>}
        </section>

        <aside className="planner-sidebar" aria-label="Progress and focus tools">
          {backendEnabled && !user && <Link className="dash-panel dash-share" to="/login" state={{ returnTo: '/preparation' + search }}>Sign in to save your plan <span aria-hidden="true">→</span></Link>}
          {cloudPlans.error && <p role="alert">{cloudPlans.error}</p>}
          <PrepProgress completed={completedCount} total={days} daysLeft={daysLeft} />
          <PomodoroTimer />
        </aside>
      </div>
    </main>
  );
}
