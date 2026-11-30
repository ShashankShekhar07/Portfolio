import React from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import Section, { Reveal } from './Section';
import codingProfilesData from '../Data/codingProfilesData';

const fmt = (n) => n.toLocaleString('en-IN');

export default function CodingProfiles() {
  const total = codingProfilesData.reduce((s, p) => s + p.solved, 0);
  // Round down to a clean "1600+" style number
  const shown = total >= 100 ? Math.floor(total / 100) * 100 : total;

  return (
    <Section
      id="coding"
      eyebrow="Competitive programming"
      title="Coding profiles"
      subtitle="Consistent problem solving across platforms keeps my data-structures and algorithms instincts sharp."
    >
      <Reveal className="card cp-summary">
        <div>
          <div className="cp-total">
            {fmt(shown)}
            <span>+</span>
          </div>
          <div className="cp-total-label">problems solved across platforms</div>
        </div>
        <div>
          <div className="cp-bar" role="img" aria-label="Share of problems solved by platform">
            {codingProfilesData.map((p) => (
              <div key={p.platform} style={{ width: `${(p.solved / total) * 100}%`, background: p.color }} />
            ))}
          </div>
          <div className="cp-legend">
            {codingProfilesData.map((p) => (
              <span key={p.platform}>
                <i style={{ background: p.color }} /> {p.platform} · {fmt(p.solved)}
              </span>
            ))}
          </div>
        </div>
      </Reveal>

      <div className="cp-grid">
        {codingProfilesData.map(({ platform, icon: Icon, username, rank, rating, maxRating, solved, link, color }, i) => (
          <Reveal key={platform} delay={i * 0.08}>
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="card cp-card"
              style={{ '--brand': color }}
              aria-label={`${platform} profile: ${username}`}
            >
              <div className="cp-head">
                <span className="cp-icon">
                  <Icon aria-hidden="true" />
                </span>
                <div>
                  <div className="cp-platform">{platform}</div>
                  <div className="cp-user">@{username}</div>
                </div>
              </div>

              <div className="cp-rating">
                <span className="cp-rating-num">{rating}</span>
                <span className="cp-rank">{rank}</span>
              </div>
              <div className="cp-rating-label">Contest rating</div>

              <dl className="cp-stats">
                <div>
                  <dt>Max rating</dt>
                  <dd>{maxRating}</dd>
                </div>
                <div>
                  <dt>Problems solved</dt>
                  <dd>{fmt(solved)}+</dd>
                </div>
              </dl>

              <span className="cp-link">
                View profile <FiArrowUpRight />
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
