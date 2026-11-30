import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiGithub, FiExternalLink, FiChevronDown, FiChevronUp } from 'react-icons/fi';
import Section from './Section';
import projectsData from '../Data/projectsData';

const INITIAL_COUNT = 6;

function initials(name) {
  return name
    .split(/[\s:]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

function ProjectCard({ p }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.3 }}
      className="card project"
    >
      <div className="project-media">
        {p.image ? (
          <img src={p.image} alt={`${p.name} screenshot`} loading="lazy" decoding="async" />
        ) : (
          <div className="project-placeholder" aria-hidden="true">
            {initials(p.name)}
          </div>
        )}
        <div className="project-badges">
          <span>{p.category}</span>
          {p.featured && <span className="featured">Featured</span>}
        </div>
      </div>
      <div className="project-body">
        <div className="project-top">
          <h3 className="project-name">{p.name}</h3>
          <span className="project-year">{p.year}</span>
        </div>
        <p className="project-desc">{p.description}</p>
        <div className="project-tech">
          {p.tech.map((t) => (
            <span className="chip" key={t}>
              {t}
            </span>
          ))}
        </div>
        {(p.github || p.live) && (
          <div className="project-links">
            {p.github && (
              <a href={p.github} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} source code on GitHub`}>
                <FiGithub /> Code
              </a>
            )}
            {p.live && (
              <a href={p.live} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} live demo`}>
                <FiExternalLink /> Live demo
              </a>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [expanded, setExpanded] = useState(false);

  const sorted = useMemo(
    () => [...projectsData].sort((a, b) => Number(!!b.featured) - Number(!!a.featured)),
    []
  );
  const categories = useMemo(() => {
    const counts = sorted.reduce((acc, p) => ({ ...acc, [p.category]: (acc[p.category] || 0) + 1 }), {});
    return [['All', sorted.length], ...Object.entries(counts)];
  }, [sorted]);

  const filtered = filter === 'All' ? sorted : sorted.filter((p) => p.category === filter);
  const visible = expanded ? filtered : filtered.slice(0, INITIAL_COUNT);

  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Things I've built"
      subtitle="A selection of products, hackathon builds and experiments. Most have live demos and source code."
    >
      <div className="filters" role="tablist" aria-label="Filter projects by category">
        {categories.map(([cat, count]) => (
          <button
            key={cat}
            role="tab"
            aria-selected={filter === cat}
            className={`filter ${filter === cat ? 'active' : ''}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
            <span className="count">{count}</span>
          </button>
        ))}
      </div>

      <motion.div layout className="projects-grid">
        <AnimatePresence mode="popLayout">
          {visible.map((p) => (
            <ProjectCard key={p.name} p={p} />
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length > INITIAL_COUNT && (
        <div className="more-wrap">
          <button className="btn btn-ghost" onClick={() => setExpanded((e) => !e)}>
            {expanded ? (
              <>
                Show less <FiChevronUp />
              </>
            ) : (
              <>
                Show all {filtered.length} projects <FiChevronDown />
              </>
            )}
          </button>
        </div>
      )}
    </Section>
  );
}
