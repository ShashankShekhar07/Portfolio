import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiMapPin, FiBriefcase, FiGithub, FiLinkedin, FiMail, FiChevronDown, FiFileText } from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';
import profile from '../Data/profile';
import useTyping from '../hooks/useTyping';
import portrait from '../assets/profile.webp';

const fade = (delay) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.2, 0.7, 0.2, 1], delay },
});

export default function Hero() {
  const typed = useTyping(profile.roles);

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-grid">
          <div>
            <motion.div {...fade(0)} className="status-pill">
              <span className="pulse" aria-hidden="true" />
              {profile.openToWork ? (
                'Open to new opportunities'
              ) : (
                <span>
                  {profile.currentRole} @ <strong>{profile.currentCompany}</strong>
                </span>
              )}
            </motion.div>

            <motion.p {...fade(0.05)} className="hero-greet">
              Hi, I'm
            </motion.p>
            <motion.h1 {...fade(0.1)} className="hero-name">
              {profile.name.split(' ')[0]} <span className="grad">{profile.name.split(' ').slice(1).join(' ')}</span>
            </motion.h1>

            <motion.p {...fade(0.18)} className="hero-role" aria-label={profile.roles.join(', ')}>
              <span aria-hidden="true">
                {typed}
                <span className="caret" />
              </span>
            </motion.p>

            <motion.p {...fade(0.26)} className="hero-lead">
              {profile.headline}
            </motion.p>

            <motion.div {...fade(0.34)} className="hero-cta">
              <a href="#projects" className="btn btn-primary">
                View my work <FiArrowRight />
              </a>
              <Link to="/resume" className="btn btn-ghost">
                <FiFileText /> Resume
              </Link>
            </motion.div>

            <motion.div {...fade(0.42)} className="hero-meta">
              <div className="socials">
                <a className="icon-btn" href={profile.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <FiGithub />
                </a>
                <a className="icon-btn" href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <FiLinkedin />
                </a>
                <a className="icon-btn" href={profile.socials.leetcode} target="_blank" rel="noopener noreferrer" aria-label="LeetCode">
                  <SiLeetcode />
                </a>
                <a className="icon-btn" href={`mailto:${profile.email}`} aria-label="Email">
                  <FiMail />
                </a>
              </div>
              <span className="meta-item">
                <FiMapPin /> {profile.location}
              </span>
            </motion.div>
          </div>

          <motion.div
            className="portrait"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1], delay: 0.15 }}
          >
            <div className="portrait-frame">
              <img src={portrait} alt={profile.name} width="640" height="800" fetchpriority="high" decoding="async" />
            </div>
            <div className="portrait-badge b1">
              <span className="badge-icon">
                <FiBriefcase />
              </span>
              <div>
                <b>{profile.currentCompany}</b>
                <span>Salesforce · AI Native</span>
              </div>
            </div>
            <div className="portrait-badge b2">
              <span className="badge-icon">
                <SiLeetcode />
              </span>
              <div>
                <b>Knight</b>
                <span>LeetCode 2009</span>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="scroll-cue">
          <a href="#about" aria-label="Scroll to About">
            <FiChevronDown />
          </a>
        </div>
      </div>
    </section>
  );
}
