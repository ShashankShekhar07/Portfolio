import React from 'react';
import Section, { Reveal } from './Section';
import achievementsData from '../Data/achievementsData';

export default function Achievements() {
  return (
    <Section id="achievements" eyebrow="Achievements" title="Highlights & recognition">
      <div className="ach-grid">
        {achievementsData.map(({ title, detail, icon: Icon, link }, i) => {
          const inner = (
            <>
              <span className="ach-icon">
                <Icon aria-hidden="true" />
              </span>
              <div>
                <h3>{title}</h3>
                <p>{detail}</p>
              </div>
            </>
          );
          return (
            <Reveal key={title} delay={(i % 2) * 0.06}>
              {link ? (
                <a className="card ach" href={link} target="_blank" rel="noopener noreferrer">
                  {inner}
                </a>
              ) : (
                <div className="card ach">{inner}</div>
              )}
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
