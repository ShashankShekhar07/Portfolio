import React from 'react';
import Section, { Reveal } from './Section';
import skillsData from '../Data/skillsData';

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="My toolkit" subtitle="Languages, frameworks and tools I use to ship production software.">
      <div className="skills-grid">
        {skillsData.map((group, i) => (
          <Reveal className="card skill-group" key={group.category} delay={(i % 3) * 0.06}>
            <h3>{group.category}</h3>
            <ul className="skill-list">
              {group.skills.map(({ name, icon: Icon, color }) => (
                <li key={name} className="skill" style={color ? { '--brand': color } : undefined}>
                  {Icon ? <Icon aria-hidden="true" /> : <span className="dot" aria-hidden="true" />}
                  {name}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
