import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

const links = [
  { path: '/companies', detail: '/company/', label: 'Companies' },
  { path: '/experiences', detail: '/experience/', label: 'Experiences' },
  { path: '/questions', label: 'Questions' },
  { path: '/preparation', label: 'Preparation' },
  { path: '/dashboard', detail: '/profile', label: 'Dashboard' },
  { path: '/interview-connect', detail: '/candidate/', label: 'Connect' },
];

function positionIndicator(track, link) {
  if (!track) return;
  const target = link || track.querySelector('[data-active="true"]');
  track.style.setProperty('--indicator-opacity', target ? '1' : '0');
  if (!target) return;

  track.style.setProperty('--indicator-x', target.offsetLeft + 'px');
  track.style.setProperty('--indicator-width', target.offsetWidth + 'px');
}

export default function Navbar() {
  const { pathname, key } = useLocation();
  const navigate = useNavigate();
  const { isLoggedIn, logout, showToast } = useApp();
  const [menuLocation, setMenuLocation] = useState(null);
  const menuOpen = menuLocation === key;
  const headerRef = useRef(null);
  const trackRef = useRef(null);
  const toggleRef = useRef(null);
  const closeMenu = () => setMenuLocation(null);

  useLayoutEffect(() => {
    const track = trackRef.current;
    positionIndicator(track);
    const observer = new ResizeObserver(() => positionIndicator(track));
    observer.observe(track);
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    const header = headerRef.current;
    const root = document.documentElement;
    let frame = 0;

    function update() {
      frame = 0;
      const scroll = Math.max(0, window.scrollY);
      const available = root.scrollHeight - root.clientHeight;
      header.style.setProperty('--nav-compact', Math.min(scroll / 120, 1));
      header.style.setProperty('--nav-progress', available > 0 ? Math.min(scroll / available, 1) : 0);
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    update();
    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(document.body);
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    trackRef.current.querySelector('.site-header-link').focus();

    function handleKey(event) {
      if (event.key === 'Escape') {
        setMenuLocation(null);
        toggleRef.current.focus();
      }
    }

    function handleOutsidePress(event) {
      if (!headerRef.current.contains(event.target)) setMenuLocation(null);
    }

    document.addEventListener('keydown', handleKey);
    document.addEventListener('pointerdown', handleOutsidePress);
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.removeEventListener('pointerdown', handleOutsidePress);
    };
  }, [menuOpen]);

  async function handleLogout() {
    closeMenu();
    try {
      await logout();
      showToast('Logged out successfully.', 'info');
      navigate('/login');
    } catch (error) {
      showToast(error.message, 'info');
    }
  }

  return (
    <header className="site-header" ref={headerRef}>
      <div className="site-header-shell">
        <Link to="/" className="site-header-brand" onClick={closeMenu} aria-current={pathname === '/' ? 'page' : undefined}>
          <span className="site-header-mark" aria-hidden="true"><span /><span /></span>
          <span>Interview<span className="site-header-brand-accent"> Intelligence</span></span>
        </Link>

        <nav className="site-header-menu" id="site-header-menu" data-open={menuOpen} aria-label="Main navigation">
          <ul className="site-header-track" ref={trackRef} onPointerLeave={() => positionIndicator(trackRef.current)}>
            {links.map(({ path, detail, label }) => {
              const active = pathname === path || Boolean(detail && pathname.startsWith(detail));
              return (
                <li key={path} className="site-header-item">
                  <Link
                    to={path}
                    className="site-header-link"
                    data-active={active}
                    aria-current={active ? (pathname === path ? 'page' : 'location') : undefined}
                    onClick={closeMenu}
                    onPointerEnter={event => positionIndicator(trackRef.current, event.currentTarget)}
                  >{label}</Link>
                </li>
              );
            })}
            <li className="site-header-mobile-share">
              <Link to="/submit" className="site-header-link" onClick={closeMenu}>Share experience</Link>
            </li>
          </ul>
        </nav>

        <div className="site-header-actions">
          <Link to="/companies" className="site-header-search" aria-label="Search companies" onClick={closeMenu}>
            <svg width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m16 16 4 4" strokeLinecap="round" />
            </svg>
          </Link>
          {isLoggedIn ? (
            <button type="button" className="site-header-account" onClick={handleLogout}>Log out</button>
          ) : (
            <Link to="/login" className="site-header-account" onClick={closeMenu}>Sign in</Link>
          )}
          <Link to="/submit" className="site-header-share" onClick={closeMenu}><span aria-hidden="true">+</span> Share experience</Link>
          <button
            type="button"
            className="site-header-toggle"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            aria-controls="site-header-menu"
            ref={toggleRef}
            onClick={() => setMenuLocation(menuOpen ? null : key)}
          ><span /><span /></button>
        </div>
        <span className="site-header-progress" aria-hidden="true" />
      </div>
    </header>
  );
}
