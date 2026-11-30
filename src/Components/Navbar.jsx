import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FiMenu, FiX, FiSun, FiMoon, FiFileText } from 'react-icons/fi';
import profile from '../Data/profile';
import useActiveSection from '../hooks/useActiveSection';

export const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'coding', label: 'Coding' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
];
const IDS = NAV_ITEMS.map((n) => n.id);

export default function Navbar({ theme, onToggleTheme }) {
  const { pathname } = useLocation();
  const onHome = pathname === '/';
  const active = useActiveSection(IDS, onHome);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const link = (item, className) => (
    <Link
      to={{ pathname: '/', hash: `#${item.id}` }}
      className={`${className} ${active === item.id ? 'active' : ''}`}
      aria-current={active === item.id ? 'true' : undefined}
      onClick={() => setOpen(false)}
    >
      {item.label}
    </Link>
  );

  return (
    <>
      <header className={`nav ${scrolled || open || !onHome ? 'scrolled' : ''}`}>
        <div className="container nav-inner">
          <Link to="/" className="brand" aria-label={`${profile.name}, home`} onClick={() => window.scrollTo({ top: 0 })}>
            <span className="brand-mark">{profile.initials}</span>
            <span>
              {profile.firstName}
              <span className="brand-dot">.</span>
            </span>
          </Link>

          <nav aria-label="Primary">
            <ul className="nav-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>{link(item, 'nav-link')}</li>
              ))}
            </ul>
          </nav>

          <div className="nav-actions">
            <button
              className="icon-btn"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title="Toggle theme"
            >
              {theme === 'dark' ? <FiSun /> : <FiMoon />}
            </button>
            <Link to="/resume" className="btn btn-primary btn-sm nav-resume">
              <FiFileText /> Resume
            </Link>
            <button
              className="icon-btn menu-btn"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              {open ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav
            className="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
          >
            <ul>
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>{link(item, '')}</li>
              ))}
            </ul>
            <Link to="/resume" className="btn btn-primary">
              <FiFileText /> View Resume
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
