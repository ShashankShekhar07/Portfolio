import React from 'react';
import { FiBriefcase, FiUsers } from 'react-icons/fi';
import Section, { Reveal, RichText } from './Section';
import experienceData from '../Data/experienceData';

export default function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Where I've worked"
      subtitle="Enterprise Salesforce, production fintech backends, CI/CD tooling and leading a campus ERP team."
    >
      <ol className="timeline">
        {experienceData.map((job, i) => (
          <Reveal as="li" key={job.company + job.role} className={`tl-item ${job.current ? 'current' : ''}`} delay={i * 0.05}>
            <span className="tl-dot" aria-hidden="true">
              {job.focus === 'Leadership' ? <FiUsers /> : <FiBriefcase />}
            </span>
            <article className="card tl-card">
              <div className="tl-top">
                <div>
                  <h3 className="tl-role">{job.role}</h3>
                  <p className="tl-company">
                    {job.company} <span className="loc">· {job.location}</span>
                  </p>
                </div>
                <div className="tl-date">
                  {job.current && <span className="now-badge">Now</span>}
                  {job.duration}
                </div>
              </div>
              <ul className="tl-points">
                {job.points.map((p, j) => (
                  <li key={j}>
                    <RichText text={p} />
                  </li>
                ))}
              </ul>
              <div className="tl-tech">
                {job.tech.map((t) => (
                  <span className="chip" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
