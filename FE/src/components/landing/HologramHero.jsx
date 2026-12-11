import { useEffect, useRef, useState } from 'react';

const MODES = ['all', 'chip', 'circuits'];
const PARTICLE_COUNT = 75;
const ORBIT_RADIUS = 120;

function buildParticles() {
  const particles = [];
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const angle = (i / PARTICLE_COUNT) * Math.PI * 2;
    particles.push({
      angle,
      radius: ORBIT_RADIUS + (Math.random() - 0.5) * 40,
      size: Math.random() * 2.5 + 0.5,
      speed: (Math.random() * 0.4 + 0.15) * (Math.random() > 0.5 ? 1 : -1),
      alpha: Math.random() * 0.7 + 0.3,
      color: Math.random() > 0.4 ? '#00D4FF' : '#6C63FF'
    });
  }
  return particles;
}

export default function HologramHero({ onModeChange }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const rafRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const [holoMode, setHoloMode] = useState('all');
  const [chipModalOpen, setChipModalOpen] = useState(false);
  const modeRef = useRef('all');

  // Update modeRef when state changes (to avoid stale closure in animation loop)
  useEffect(() => { modeRef.current = holoMode; }, [holoMode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    const particles = buildParticles();
    let time = 0;

    function resize() {
      canvas.width = container.offsetWidth;
      canvas.height = container.offsetHeight;
    }
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      mouseRef.current = {
        x: (e.clientX - rect.left - rect.width / 2) / rect.width,
        y: (e.clientY - rect.top - rect.height / 2) / rect.height
      };
    };
    container.addEventListener('mousemove', handleMouseMove);

    function drawChip(ctx, cx, cy, chipY, mode) {
      if (mode === 'circuits') return;
      ctx.save();
      const glowAlpha = 0.6 + Math.sin(time * 3) * 0.2;
      // Outer glow
      const grad = ctx.createRadialGradient(cx, chipY, 0, cx, chipY, 70);
      grad.addColorStop(0, `rgba(0, 212, 255, ${glowAlpha * 0.4})`);
      grad.addColorStop(0.5, `rgba(108, 99, 255, ${glowAlpha * 0.2})`);
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, chipY, 70, 0, Math.PI * 2);
      ctx.fill();
      // Core chip rectangle
      const cw = 54, ch = 54;
      const cx0 = cx - cw / 2, cy0 = chipY - ch / 2;
      ctx.fillStyle = '#0A1628';
      ctx.strokeStyle = `rgba(0, 212, 255, ${glowAlpha})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(cx0, cy0, cw, ch, 6);
      ctx.fill();
      ctx.stroke();
      // Inner grid pattern
      ctx.strokeStyle = `rgba(0, 212, 255, 0.25)`;
      ctx.lineWidth = 0.5;
      for (let gx = cx0 + 9; gx < cx0 + cw; gx += 9) {
        ctx.beginPath(); ctx.moveTo(gx, cy0); ctx.lineTo(gx, cy0 + ch); ctx.stroke();
      }
      for (let gy = cy0 + 9; gy < cy0 + ch; gy += 9) {
        ctx.beginPath(); ctx.moveTo(cx0, gy); ctx.lineTo(cx0 + cw, gy); ctx.stroke();
      }
      // Center hot-spot glow
      ctx.fillStyle = `rgba(0, 212, 255, ${glowAlpha})`;
      ctx.beginPath();
      ctx.arc(cx, chipY, 6 + Math.sin(time * 4) * 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function drawParticles(ctx, cx, cy, chipY, mode) {
      if (mode === 'chip') return;
      particles.forEach(p => {
        p.angle += p.speed * 0.012;
        const px = cx + Math.cos(p.angle) * p.radius;
        const py = chipY + Math.sin(p.angle) * p.radius * 0.45;
        const alpha = p.alpha * (0.7 + Math.sin(time * 2 + p.angle) * 0.3);
        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color.replace(')', `, ${alpha})`).replace('rgb', 'rgba');
        ctx.fill();
        // Trail lines from chip center to outer particles
        if (Math.random() > 0.97) {
          ctx.beginPath();
          ctx.moveTo(cx, chipY);
          ctx.lineTo(px, py);
          ctx.strokeStyle = `${p.color.replace(')', ', 0.15)')?.replace('rgb', 'rgba') || 'rgba(0,212,255,0.15)'}`;
          ctx.lineWidth = 0.4;
          ctx.stroke();
        }
      });
    }

    function drawElectricTrails(ctx, cx, cy, chipY, mode) {
      if (mode === 'chip') return;
      const trailCount = 8;
      for (let i = 0; i < trailCount; i++) {
        const startAngle = (i / trailCount) * Math.PI * 2 + time * 0.2;
        const length = 60 + Math.sin(time * 1.5 + i) * 25;
        const sx = cx + Math.cos(startAngle) * 28;
        const sy = chipY + Math.sin(startAngle) * 20;
        const ex = cx + Math.cos(startAngle) * (28 + length);
        const ey = chipY + Math.sin(startAngle) * (20 + length * 0.45);
        const alpha = 0.2 + Math.sin(time * 3 + i * 0.7) * 0.15;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        // Zigzag path
        const mx = (sx + ex) / 2 + (Math.random() - 0.5) * 10;
        const my = (sy + ey) / 2 + (Math.random() - 0.5) * 8;
        ctx.quadraticCurveTo(mx, my, ex, ey);
        ctx.strokeStyle = `rgba(0, 212, 255, ${alpha})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
    }

    function frame() {
      time += 0.016;
      const w = canvas.width, h = canvas.height;
      const cx = w / 2 + mouseRef.current.x * 20;
      const chipY = h * 0.42 + Math.sin(time * 2.4) * 12 + mouseRef.current.y * 15;
      const mode = modeRef.current;

      ctx.clearRect(0, 0, w, h);

      drawParticles(ctx, cx, h / 2, chipY, mode);
      drawElectricTrails(ctx, cx, h / 2, chipY, mode);
      drawChip(ctx, cx, h / 2, chipY, mode);

      rafRef.current = requestAnimationFrame(frame);
    }
    frame();

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      container.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const handleModeChange = (mode) => {
    setHoloMode(mode);
    onModeChange?.(mode);
  };

  return (
    <div ref={containerRef} className="hero-hologram-container" id="hero-hologram-container">
      <canvas ref={canvasRef} id="hero-hologram-canvas" />

      {/* Chip hotspot overlay — clickable */}
      <div
        id="hero-chip-hotspot"
        className="hero-chip-hotspot"
        onClick={() => setChipModalOpen(true)}
        title="View Quantum Core Specs"
      >
        <span className="chip-hotspot-pulse"></span>
      </div>

      {/* Mode selector buttons */}
      <div className="holo-mode-switcher">
        {MODES.map(mode => (
          <button
            key={mode}
            className={`holo-mode-btn ${holoMode === mode ? 'active' : ''}`}
            onClick={() => handleModeChange(mode)}
          >
            {mode === 'all' ? 'All Layers' : mode === 'chip' ? 'Chip Core' : 'Circuits'}
          </button>
        ))}
      </div>

      {/* Chip Intel Modal */}
      {chipModalOpen && (
        <div className="modal-overlay active" onClick={e => { if (e.target === e.currentTarget) setChipModalOpen(false); }}>
          <div className="modal-container chip-intel-modal">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h3 style={{ fontSize: '1.2rem' }}>⚡ II Quantum Neural Processing Core</h3>
              <button onClick={() => setChipModalOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: '1.4rem', cursor: 'pointer' }}>&times;</button>
            </div>
            <div className="chip-intel-grid">
              <div className="chip-stat"><span className="cs-label">PROCESSING NODES</span><span className="cs-val">3,240+</span></div>
              <div className="chip-stat"><span className="cs-label">COMPANIES INDEXED</span><span className="cs-val">650+</span></div>
              <div className="chip-stat"><span className="cs-label">QUESTION VECTORS</span><span className="cs-val">8,520+</span></div>
              <div className="chip-stat"><span className="cs-label">CANDIDATE PROFILES</span><span className="cs-val">14,200+</span></div>
            </div>
            <p style={{ marginTop: '1.25rem', color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.7 }}>
              The Interview Intelligence core processes real candidate experiences from 650+ companies to generate
              predictive interview topic weights, question frequency signals, and adaptive preparation roadmaps in real-time.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
