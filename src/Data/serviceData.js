// ─────────────────────────────────────────────────────────────
//  SERVICES: what you can be hired for.
//  `icon` comes from react-icons/fi (Feather icons): https://react-icons.github.io/react-icons/icons/fi/
// ─────────────────────────────────────────────────────────────
import { FiLayers, FiServer, FiCloud, FiCpu, FiGitBranch, FiShield } from 'react-icons/fi';

const serviceData = [
  {
    name: 'Full-Stack Web Apps',
    icon: FiLayers,
    description:
      'End-to-end web products, from data model to UI: responsive React frontends on Node.js or Django backends, with auth, dashboards and payments.',
    tags: ['React', 'Node.js', 'Django', 'MongoDB / PostgreSQL'],
  },
  {
    name: 'Backend & Microservices',
    icon: FiServer,
    description:
      'Scalable REST APIs and services built to production standards: event-driven pipelines, SDK and dependency design, and observability for debugging live issues.',
    tags: ['Fastify', 'REST', 'GCP Pub/Sub', 'Grafana'],
  },
  {
    name: 'Salesforce Development',
    icon: FiCloud,
    description:
      'Custom Lightning Web Components, Apex logic and SOQL-backed workflows, with integrations across Sales, Service, Experience and Data Cloud.',
    tags: ['Apex', 'LWC', 'SOQL', 'LDS'],
  },
  {
    name: 'AI-Powered Features',
    icon: FiCpu,
    description:
      'LLM-assisted features using the Gemini API, plus classic ML models wrapped in usable interfaces, so AI does something useful for your users.',
    tags: ['Gemini API', 'Python', 'Scikit-learn', 'Flask'],
  },
  {
    name: 'CI/CD & DevOps',
    icon: FiGitBranch,
    description:
      'Automated build, test and deploy pipelines with GitHub Actions and Docker, so every push ships safely and reproducibly.',
    tags: ['GitHub Actions', 'Docker', 'Linux', 'Vercel'],
  },
  {
    name: 'Testing & Code Quality',
    icon: FiShield,
    description:
      'Unit and integration test suites, coverage improvements and static-analysis clean-ups that make a codebase safer to change.',
    tags: ['Jest', 'Integration tests', 'SonarQube'],
  },
];

export default serviceData;
