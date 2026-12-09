import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Logo from './Logo';
import Button from './Button';
import { nav } from '../data/site';

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link to="/" className="brand" aria-label="Homiq home"><Logo /></Link>
        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          <span className="bars" aria-hidden="true" />
        </button>
        <nav id="primary-nav" className={`nav ${open ? 'is-open' : ''}`} aria-label="Main">
          <ul>
            {nav.map((n) => (
              <li key={n.to}><NavLink to={n.to}>{n.label}</NavLink></li>
            ))}
          </ul>
          <Button to="/request" className="nav-cta">Request a service</Button>
        </nav>
      </div>
    </header>
  );
}
