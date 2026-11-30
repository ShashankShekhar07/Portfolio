// ─────────────────────────────────────────────────────────────
//  SKILLS — grouped by category.
//  `icon` is optional. Browse icons at https://react-icons.github.io/react-icons
//  (the "Simple Icons" set, prefix "Si"). Without an icon a skill still shows as text.
// ─────────────────────────────────────────────────────────────
import {
  SiCplusplus, SiPython, SiJavascript, SiTypescript, SiSalesforce, SiGo,
  SiNodedotjs, SiReact, SiDjango, SiFlask, SiExpress, SiFastify,
  SiMongodb, SiPostgresql, SiMysql,
  SiGit, SiDocker, SiLinux, SiPostman, SiGrafana, SiGithubactions, SiSonarqube,
  SiGooglecloud, SiVercel, SiHtml5, SiCss3, SiRedux, SiSocketdotio, SiJsonwebtokens,
} from 'react-icons/si';

const skillsData = [
  {
    category: 'Languages',
    skills: [
      { name: 'C++', icon: SiCplusplus, color: '#00599C' },
      { name: 'Python', icon: SiPython, color: '#3776AB' },
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
      { name: 'Apex', icon: SiSalesforce, color: '#00A1E0' },
      { name: 'Go', icon: SiGo, color: '#00ADD8' },
    ],
  },
  {
    category: 'Frameworks & Libraries',
    skills: [
      { name: 'Node.js', icon: SiNodedotjs, color: '#5FA04E' },
      { name: 'ReactJS', icon: SiReact, color: '#61DAFB' },
      { name: 'LWC', icon: SiSalesforce, color: '#00A1E0' },
      { name: 'Fastify', icon: SiFastify, color: '#8a8a8a' },
      { name: 'Express', icon: SiExpress, color: '#8a8a8a' },
      { name: 'Django', icon: SiDjango, color: '#44B78B' },
      { name: 'Flask', icon: SiFlask, color: '#8a8a8a' },
      { name: 'Redux', icon: SiRedux, color: '#764ABC' },
      { name: 'Socket.io', icon: SiSocketdotio, color: '#8a8a8a' },
    ],
  },
  {
    category: 'Databases',
    skills: [
      { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
      { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
      { name: 'SOQL', icon: SiSalesforce, color: '#00A1E0' },
    ],
  },
  {
    category: 'Cloud & Platforms',
    skills: [
      { name: 'Salesforce Cloud', icon: SiSalesforce, color: '#00A1E0' },
      { name: 'GCP Pub/Sub', icon: SiGooglecloud, color: '#4285F4' },
      { name: 'Azure' },
      { name: 'Vercel', icon: SiVercel, color: '#8a8a8a' },
      { name: 'REST APIs' },
      { name: 'Microservices' },
      { name: 'JWT Auth', icon: SiJsonwebtokens, color: '#D63AFF' },
    ],
  },
  {
    category: 'Tools & DevOps',
    skills: [
      { name: 'Git', icon: SiGit, color: '#F05032' },
      { name: 'Docker', icon: SiDocker, color: '#2496ED' },
      { name: 'Linux', icon: SiLinux, color: '#FCC624' },
      { name: 'GitHub Actions', icon: SiGithubactions, color: '#2088FF' },
      { name: 'Grafana', icon: SiGrafana, color: '#F46800' },
      { name: 'Postman', icon: SiPostman, color: '#FF6C37' },
      { name: 'SonarQube', icon: SiSonarqube, color: '#4E9BCD' },
    ],
  },
  {
    category: 'Web Fundamentals',
    skills: [
      { name: 'HTML5', icon: SiHtml5, color: '#E34F26' },
      { name: 'CSS3', icon: SiCss3, color: '#1572B6' },
    ],
  },
];

export default skillsData;
