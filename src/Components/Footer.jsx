import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowUp, FiGithub, FiLinkedin, FiInstagram, FiMail } from 'react-icons/fi';
import profile from '../Data/profile';
import { NAV_ITEMS } from './Navbar';

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 800);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <Link to="/" className="brand">
            <span className="brand-mark">{profile.initials}</span>
            <span>{profile.name}</span>
          </Link>
          <p style={{ marginTop: 10 }}>© {new Date().getFullYear()} {profile.name}. Built with React.</p>
        </div>

        <nav className="footer-links" aria-label="Footer">
          {NAV_ITEMS.map((n) => (
            <Link key={n.id} to={{ pathname: '/', hash: `#${n.id}` }}>
              {n.label}
            </Link>
          ))}
          <Link to="/resume">Resume</Link>
        </nav>

        <div className="socials">
          <a className="icon-btn" href={profile.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <FiGithub />
          </a>
          <a className="icon-btn" href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <FiLinkedin />
          </a>
          {profile.socials.instagram && (
            <a className="icon-btn" href={profile.socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <FiInstagram />
            </a>
          )}
          <a className="icon-btn" href={`mailto:${profile.email}`} aria-label="Email">
            <FiMail />
          </a>
        </div>
      </div>

      {showTop && (
        <button className="icon-btn to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">
          <FiArrowUp />
        </button>
      )}
    </footer>
  );
}
