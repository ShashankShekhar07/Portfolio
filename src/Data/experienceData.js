// ─────────────────────────────────────────────────────────────
//  EXPERIENCE — newest first. **text** renders bold in bullet points.
//  Set `current: true` on the role you're in now.
// ─────────────────────────────────────────────────────────────

const experienceData = [
  {
    role: 'AI Native Software Developer',
    company: 'Accenture',
    location: 'Bengaluru · On-site',
    duration: 'Jul 2026 – Present',
    current: true,
    focus: 'Salesforce Development',
    points: [
      'Develop Salesforce applications using **Apex, LWC, SOQL and JavaScript**, building reusable components and enterprise workflows across **Data Cloud, Sales Cloud, Service Cloud and Experience Cloud**.',
      'Implement data-driven LWC interfaces using **wired/imperative Apex, Lightning Data Service and REST APIs** for record retrieval, DML operations, integrations and data refresh.',
    ],
    tech: ['Apex', 'LWC', 'SOQL', 'JavaScript', 'Lightning Data Service', 'REST APIs'],
  },
  {
    role: 'Backend Intern',
    company: 'FinacPlus Global Services',
    location: 'Bengaluru · On-site',
    duration: 'Jan 2026 – May 2026',
    focus: 'Backend Development',
    points: [
      'Developed and debugged **Node.js microservices**, resolving production 500-level issues using Grafana and raising backend test coverage from **0% to 83%**. Resolved SonarQube issues across **10 SDKs**.',
      'Architected **op-api-loader**, centralising **~40 SDKs** and removing direct service-to-SDK dependencies, which cut SDK version updates down to **two PRs**.',
      'Built event-driven loan archival on **GCP Pub/Sub and MongoDB**, and delivered LOS → TC, pre-audit, DSCR and waiver workflows across production fintech services.',
    ],
    tech: ['Node.js', 'Fastify', 'MongoDB', 'GCP Pub/Sub', 'REST APIs', 'Microservices', 'Grafana'],
  },
  {
    role: 'SDE Intern',
    company: 'Keploy Inc.',
    location: 'Remote',
    duration: 'Oct 2025 – Nov 2025',
    focus: 'Integration Testing',
    points: [
      'Optimised **GitHub Actions CI/CD workflows** and resolved DNS-related issues, improving integration-test reliability and reproducibility in distributed environments.',
    ],
    tech: ['Go', 'GitHub Actions', 'Azure', 'DNS', 'CI/CD'],
  },
  {
    role: 'Team Lead · Purchase Module',
    company: 'Fusion ERP, IIIT Jabalpur',
    location: 'Jabalpur',
    duration: 'Aug 2024 – Aug 2025',
    focus: 'Leadership',
    points: [
      'Directed a **10-member team** to design and implement purchase workflows with a Django backend and ReactJS frontend, streamlining ERP processes for the institute.',
    ],
    tech: ['Django', 'ReactJS', 'PostgreSQL'],
  },
];

export default experienceData;
