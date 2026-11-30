import React from 'react';
import { FiBookOpen } from 'react-icons/fi';
import Section, { Reveal, RichText } from './Section';
import profile from '../Data/profile';
import educationData from '../Data/educationData';

function StatValue({ value }) {
  const m = String(value).match(/^(.*?)(\+?)$/);
  return (
    <div className="stat-value">
      {m[1]}
      {m[2] && <span className="plus">+</span>}
    </div>
  );
}

export default function About() {
  return (
    <Section id="about" eyebrow="About me" title="Engineer by training, builder by habit.">
      <div className="about-grid">
        <Reveal className="about-text">
          {profile.about.map((p, i) => (
            <p key={i}>
              <RichText text={p} />
            </p>
          ))}
          <div className="stats">
            {profile.stats.map((s) => (
              <div className="card stat" key={s.label}>
                <StatValue value={s.value} />
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="card edu" delay={0.1}>
          <h3>
            <FiBookOpen /> Education
          </h3>
          <ol className="edu-list">
            {educationData.map((e) => (
              <li className="edu-item" key={e.degree}>
                <div className="edu-degree">{e.degree}</div>
                <div className="edu-inst">{e.institution}</div>
                <div className="edu-meta">
                  <span className="chip">{e.duration}</span>
                  <span className="chip">{e.grade}</span>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </Section>
  );
}
