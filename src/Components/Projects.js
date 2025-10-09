import React, { useState, useEffect } from 'react';
import './Projects.css';
import synergyImage from '../Image/synergy.png';
import cfCopImage from '../Image/cfcop.jpg';
import wintraImage from '../Image/wintra.jpg';
import komImage from '../Image/kom.jpg';
import psimage from "../Image/ps.jpg";
import lp1 from "../Image/lp1.jpg";
import lp2 from "../Image/lp2.jpg";
import komImage2 from '../Image/kom2.jpg';
import d2simage from "../Image/d2s.png";
import fsimg from "../Image/Fusion.png";
import pf from "../Image/portfolio.png";

const sampleProjects = [
  {
    _id: '1',
    name: 'Synergy',
    description: 'Aligned AI analysis with policy frameworks for seamless school restructuring. Enabled data-driven insights to assist policymakers in equitable resource distribution. Developed a dashboard for real-time tracking and stakeholder engagement.',
    techStack: ['ReactJS', 'NodeJS', 'ExpressJS', 'Python', 'Flask-API', 'MongoDB'],
    year: '2024-24',
    imageUrl: synergyImage,
    githubLink: 'https://github.com/ShashankShekhar07/Synergy',
    testLink: 'https://synergy-sha.netlify.app/',
  },
   {
    _id: '2',
    name: 'Wintra',
    description: 'Built a full-stack e-commerce platform with vendor dashboards, cart management, and RazorPay integration, ensuring fast, reliable backend performance with Node.js and MongoDB.',
    techStack: ['ReactJS', 'NodeJS', 'ExpressJS', 'MongoDB','Razorpay API'],
    year: '2023-24',
    imageUrl: wintraImage,
    githubLink: 'https://github.com/ShashankShekhar07/Wintra',
    testLink: 'https://wintra.netlify.app/',
  },
  {
    _id: '3',
    name: 'CF COP',
    description: 'A platform to expose cheaters and promote fair play in online contests. It also shows the contests IDs where there are skipped contests.',
    techStack: ['ReactJS', 'NodeJS', 'ExpressJS', 'MongoDB'],
    year: '2022',
    imageUrl: cfCopImage,
    githubLink: 'https://github.com/ShashankShekhar07/CFcop',
    testLink: 'https://cfcop.netlify.app/',
  }
  ,
  {
    _id: '4',
    name: 'Kommercio',
    description: 'Constructed a custom e-commerce platform using the MERN stack. Designed a user-friendly and intuitive front-end for a seamless shopping experience. Added the admin panel and deployed using render.',
    techStack: ['ReactJS', 'NodeJS', 'ExpressJS', 'MongoDB','Paypal API'],
    year: '2023-24',
    imageUrl: komImage,
    imageUrl2:komImage2,
    // githubLink: 'https://github.com/ShashankShekhar07/Wintra',
    testLink: 'https://kommercio.netlify.app/',
  },
 
  {
    _id: '5',
    name: 'Live Polling System',
    description: 'Real-time polling app for teachers and students. Teachers create and start polls; students answer within a time limit and view live results',
    techStack: ['ReactJS', 'NodeJS', 'Socket.io'],
    year: '2025-25',
    imageUrl: lp1,
    imageUrl2:lp2,
    githubLink: 'https://github.com/ShashankShekhar07/Live-Polling-System',
    testLink: 'https://live-polling-system-zeta-rosy.vercel.app/',
  },
  {
    _id: '5',
    name: 'Fusion',
    description: 'College Website in Progression . Team Lead of the Purchase Module',
    techStack: ['ReactJS', 'Django', 'Python', 'Postgres'],
    year: '2022-23',
    imageUrl: fsimg,
    githubLink: 'https://github.com/ShashankShekhar07/Fusion-client/tree/gad-6',
    testLink: 'http://fusion.iiitdmj.ac.in/',
  },
  {
    _id: '6',
    name: 'Drawn2Shoe',
    description: 'A webapp made through SQL where anyone can sell or buy their shoes/kicks with really attractive frontend',
    techStack: ['ReactJS', 'NodeJS', 'ExpressJS', 'SQL'],
    year: '2022-23',
    imageUrl: d2simage,
    githubLink: 'https://github.com/ShashankShekhar07/Drawn2Shoe',
  },
  {
    _id: '7',
    name: 'PawSuraksha',
    description: 'Developed an AI-powered pet health platform with real-time monitoring, personalized care recommendations, and seamless veterinary integration, ensuring intelligent, proactive, and reliable pet care.',
    techStack: ['ReactJS'],
    year: '2024-24',
    imageUrl: psimage,
    testLink: 'https://pawsuraksha.netlify.app/',
  },
  {
    _id: '8',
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
                    { project.githubLink && (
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

// const Projects = () => {
//   const [currentImageIndex, setCurrentImageIndex] = useState({});

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentImageIndex((prev) => {
//         const newIndex = { ...prev };
//         sampleProjects.forEach((project) => {
//           if (project.imageUrl2) {
//             newIndex[project._id] = prev[project._id] === 0 ? 1 : 0;
//           }
//         });
//         return newIndex;
//       });
//     }, 2000); // change image every 2 seconds
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="projects-container">
//       <h2 className="projects-title">My Projects</h2>
//       <div className="projects-grid">
//         {sampleProjects.map((project) => (
//           <div key={project._id} className="project-card">
//             <div className="project-image-container">
//               <img
//                 src={
//                   project.imageUrl2
//                     ? currentImageIndex[project._id] === 1
//                       ? project.imageUrl2
//                       : project.imageUrl
//                     : project.imageUrl
//                 }
//                 alt={project.name}
//                 className="project-image"
//               />
//             </div>
//             <div className="project-info">
//               <h3 className="project-name">{project.name}</h3>
//               <p className="project-description">{project.description}</p>
//               <div className="tech-stack">
//                 {project.techStack.map((tech, index) => (
//                   <span key={index} className="tech-tag">
//                     {tech}
//                   </span>
//                 ))}
//               </div>
//               <div className="project-links">
//                 {project.githubLink && (
//                   <a
//                     href={project.githubLink}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="project-link"
//                   >
//                     GitHub
//                   </a>
//                 )}
//                 {project.testLink && (
//                   <a
//                     href={project.testLink}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="project-link"
//                   >
//                     Live Demo
//                   </a>
//                 )}
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

export default Projects;
