import React from 'react';
import { FiArrowRight } from 'react-icons/fi';
import Section, { Reveal } from './Section';
import serviceData from '../Data/serviceData';

export default function Services() {
  return (
    <Section
      id="services"
      eyebrow="Services"
      title="How I can help"
      subtitle="Available for freelance work and collaborations. Here's what I can take from idea to production."
    >
      <div className="services-grid">
        {serviceData.map(({ name, icon: Icon, description, tags }, i) => (
          <Reveal className="card service" key={name} delay={(i % 3) * 0.06}>
            <span className="service-num">{String(i + 1).padStart(2, '0')}</span>
            <span className="service-icon">
              <Icon aria-hidden="true" />
            </span>
            <h3>{name}</h3>
            <p>{description}</p>
            <div className="service-tags">
              {tags.map((t) => (
                <span className="chip" key={t}>
                  {t}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="card cta-band">
        <div>
          <h3>Have a project in mind?</h3>
          <p>Tell me what you're building. I usually reply within a day.</p>
        </div>
        <a href="#contact" className="btn btn-primary">
          Start a conversation <FiArrowRight />
        </a>
      </Reveal>
    </Section>
  );
}
