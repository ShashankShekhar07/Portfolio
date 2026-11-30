import React, { useState } from 'react';
import { FiMail, FiLinkedin, FiGithub, FiMapPin, FiCopy, FiCheck, FiSend, FiPhone } from 'react-icons/fi';
import Section, { Reveal } from './Section';
import profile from '../Data/profile';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (e) {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  // No backend needed: opens the visitor's mail app with the message pre-filled.
  const onSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const linkedinHandle = profile.socials.linkedin.replace(/\/$/, '').split('/').pop();
  const githubHandle = profile.socials.github.split('/').pop();

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's build something together"
      subtitle="Whether it's a role, a freelance project or just a hello, my inbox is open."
    >
      <div className="contact-grid">
        <Reveal className="card contact-info">
          <div className="contact-row">
            <span className="ci">
              <FiMail />
            </span>
            <a href={`mailto:${profile.email}`} style={{ minWidth: 0 }}>
              <div className="cl">Email</div>
              <div className="cv">{profile.email}</div>
            </a>
            <button className="icon-btn copy" onClick={copyEmail} aria-label="Copy email address" title="Copy email">
              {copied ? <FiCheck /> : <FiCopy />}
            </button>
          </div>
          {profile.phone && (
            <a className="contact-row" href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`}>
              <span className="ci">
                <FiPhone />
              </span>
              <div style={{ minWidth: 0 }}>
                <div className="cl">Phone</div>
                <div className="cv">{profile.phone}</div>
              </div>
            </a>
          )}
          <a className="contact-row" href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer">
            <span className="ci">
              <FiLinkedin />
            </span>
            <div style={{ minWidth: 0 }}>
              <div className="cl">LinkedIn</div>
              <div className="cv">{linkedinHandle}</div>
            </div>
          </a>
          <a className="contact-row" href={profile.socials.github} target="_blank" rel="noopener noreferrer">
            <span className="ci">
              <FiGithub />
            </span>
            <div style={{ minWidth: 0 }}>
              <div className="cl">GitHub</div>
              <div className="cv">{githubHandle}</div>
            </div>
          </a>
          <div className="contact-row">
            <span className="ci">
              <FiMapPin />
            </span>
            <div>
              <div className="cl">Based in</div>
              <div className="cv">{profile.location}</div>
            </div>
          </div>
        </Reveal>

        <Reveal as="form" className="card contact-form" onSubmit={onSubmit} delay={0.08}>
          <div className="form-row">
            <div className="field">
              <label htmlFor="c-name">Name</label>
              <input id="c-name" required value={form.name} onChange={update('name')} autoComplete="name" />
            </div>
            <div className="field">
              <label htmlFor="c-email">Email</label>
              <input id="c-email" type="email" required value={form.email} onChange={update('email')} autoComplete="email" />
            </div>
          </div>
          <div className="field">
            <label htmlFor="c-msg">Message</label>
            <textarea id="c-msg" required value={form.message} onChange={update('message')} />
          </div>
          <div>
            <button type="submit" className="btn btn-primary">
              <FiSend /> Send message
            </button>
          </div>
          <p className="form-note">Opens your email app with the message ready to send.</p>
        </Reveal>
      </div>
    </Section>
  );
}
