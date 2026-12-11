import { useEffect, useRef, useState } from 'react';

const STAT_ITEMS = [
  { id: 'experiences', target: 3240, label: 'Verified Experiences', suffix: '+' },
  { id: 'companies', target: 650, label: 'Companies Indexed', suffix: '+' },
  { id: 'questions', target: 8520, label: 'Interview Questions', suffix: '+' },
  { id: 'candidates', target: 14200, label: 'Candidates Helped', suffix: '+' }
];

function animateCounter(el, target, duration = 1800) {
  const start = performance.now();
  const step = (timestamp) => {
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target).toLocaleString() + '+';
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

export default function StatsSection() {
  const sectionRef = useRef(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !animated) {
        setAnimated(true);
        STAT_ITEMS.forEach(item => {
          const counterEl = document.getElementById(`stat-${item.id}`);
          if (counterEl) animateCounter(counterEl, item.target);
        });
        observer.disconnect();
      }
    }, { threshold: 0.3 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [animated]);

  return (
    <section ref={sectionRef} className="stats-section">
      <div className="stats-grid">
        {STAT_ITEMS.map(item => (
          <div key={item.id} className="stat-card glass-panel">
            <div id={`stat-${item.id}`} className="stat-number">0+</div>
            <div className="stat-label">{item.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
