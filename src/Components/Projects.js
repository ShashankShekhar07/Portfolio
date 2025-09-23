import React, { useState } from 'react';
import './Projects.css';
import synergyImage from '../Image/synergy.png';
import cfCopImage from '../Image/cfcop.jpg';
import wintraImage from '../Image/wintra.jpg';
import d2simage from "../Image/d2s.png";
import fsimg from "../Image/Fusion.png";
import pf from "../Image/portfolio.png";

const sampleProjects = [
  {
    _id: '1',
    name: 'Synergy',
    description: 'Aligned AI analysis with policy frameworks for seamless school restructuring. Enabled data-driven insights to assist policymakers in equitable resource distribution. Developed a dashboard for real-time tracking and stakeholder engagement.',
    techStack: ['ReactJS', 'NodeJS', 'ExpressJS', 'Python', 'Flask-API', 'MongoDB'],
    imageUrl: synergyImage,
    testLink: 'https://synergy-frontend-drab.vercel.app/',
  },
  {
    _id: '2',
    name: 'CF COP',
    description: 'A platform to expose cheaters and promote fair play in online contests. It also shows the contests IDs where there are skipped contests.',
    techStack: ['ReactJS', 'NodeJS', 'ExpressJS', 'MongoDB'],
    year: '2022',
    imageUrl: cfCopImage,
    githubLink: 'https://github.com/ShashankShekhar07/CFcop',
    testLink: 'https://cfcop.netlify.app/',
  },
  {
    _id: '3',
    name: 'Wintra',
    description: 'Constructed a custom e-commerce platform using the MERN stack. Designed a user-friendly and intuitive front-end for a seamless shopping experience. Added the admin panel and deployed using render.',
    techStack: ['ReactJS', 'NodeJS', 'ExpressJS', 'MongoDB'],
    year: '2022-23',
    imageUrl: wintraImage,
    githubLink: 'https://github.com/ShashankShekhar07/Wintra',
    testLink: 'https://wintra.netlify.app/',
  },
  {
    _id: '4',
    name: 'Fusion',
    description: 'College Website in Progression . Team Lead of the Purchase Module',
    techStack: ['ReactJS', 'Django', 'Python', 'Postgres'],
    year: '2022-23',
    imageUrl: fsimg,
    githubLink: 'https://github.com/ShashankShekhar07/Fusion-client/tree/gad-6',
    testLink: 'http://fusion.iiitdmj.ac.in/',
  },
  {
    _id: '5',
    name: 'Drawn2Shoe',
    description: 'A webapp made through SQL where anyone can sell or buy their shoes/kicks with really attractive frontend',
    techStack: ['ReactJS', 'NodeJS', 'ExpressJS', 'SQL'],
    year: '2022-23',
    imageUrl: d2simage,
    githubLink: 'https://github.com/ShashankShekhar07/Drawn2Shoe',
  },
  {
    _id: '6',
    name: 'Portfolio Website',
    description: 'A personal portfolio website to showcase projects, blogs, and coding profiles with a sleek and interactive user interface.',
    techStack: ['ReactJS', 'Material-UI', 'JavaScript'],
    year: '2023',
    imageUrl: pf,
  },
];

const Projects = () => {
  const [hoveredProject, setHoveredProject] = useState(null);

  return (
    <div className="projects-container">
      <h2 className="projects-title">My Projects</h2>
      <div className="projects-grid">
        {sampleProjects.map((project) => (
          <div
            key={project._id}
            className="project-card"
            onMouseEnter={() => setHoveredProject(project._id)}
            onMouseLeave={() => setHoveredProject(null)}
          >
            <div className="project-image-container">
              <img src={project.imageUrl} alt={project.name} className="project-image" />
              {hoveredProject === project._id && (
                <div className="project-overlay">
                  <div className="project-links">
                    {project.name !== 'Synergy' && project.githubLink && (
                      <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="project-link">
                        GitHub
                      </a>
                    )}
                    {project.testLink && (
                      <a href={project.testLink} target="_blank" rel="noopener noreferrer" className="project-link">
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
            <div className="project-info">
              <h3 className="project-name">{project.name}</h3>
              <p className="project-description">{project.description}</p>
              <div className="tech-stack">
                {project.techStack.map((tech, index) => (
                  <span key={index} className="tech-tag">{tech}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
