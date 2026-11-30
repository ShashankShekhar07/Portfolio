// ─────────────────────────────────────────────────────────────
//  PROJECTS. Add a new object to add a project.
//  - image: import a compressed image from src/assets/projects (WebP, ≤1000px wide)
//  - category: used by the filter chips ('Full Stack', 'AI / ML', ...)
//  - featured: true puts it first with a "Featured" badge
//  - github / live: optional links
// ─────────────────────────────────────────────────────────────
import synergy from '../assets/projects/synergy.webp';
import wintra from '../assets/projects/wintra.webp';
import cfcop from '../assets/projects/cfcop.webp';
import kom from '../assets/projects/kom.webp';
import lp1 from '../assets/projects/lp1.webp';
import fusion from '../assets/projects/fusion.webp';
import d2s from '../assets/projects/d2s.webp';
import ps from '../assets/projects/ps.webp';
import portfolio from '../assets/projects/portfolio.webp';

const projectsData = [
  {
    name: 'Synergy: AI Academic Analysis Tool',
    description:
      'Aligned AI analysis with policy frameworks for seamless school restructuring. Enabled data-driven insights to help policymakers distribute resources equitably, with a dashboard for real-time tracking and stakeholder engagement. Built for Smart India Hackathon 2024 (Finalist).',
    tech: ['ReactJS', 'Python', 'Flask', 'Gemini API', 'JWT', 'MongoDB'],
    year: '2024',
    category: 'AI / ML',
    featured: true,
    image: synergy,
    github: 'https://github.com/ShashankShekhar07/Synergy',
    live: 'https://synergy-sha.netlify.app/',
  },
  {
    name: 'Kommercio',
    description:
      'Custom e-commerce platform on the MERN stack with vendor dashboards, cart management, an admin panel and secure PayPal checkout. Built for a fast, reliable backend.',
    tech: ['ReactJS', 'Node.js', 'Express', 'MongoDB', 'JWT', 'PayPal API'],
    year: '2023 – 24',
    category: 'Full Stack',
    featured: true,
    image: kom,
    live: 'https://kommercio.netlify.app/',
  },
  {
    name: 'Fusion ERP: Purchase Module',
    description:
      "IIIT Jabalpur's campus ERP. Led the Purchase Module team of 10, designing purchase workflows on a Django backend and React frontend.",
    tech: ['ReactJS', 'Django', 'Python', 'PostgreSQL'],
    year: '2024 – 25',
    category: 'Full Stack',
    featured: true,
    image: fusion,
    github: 'https://github.com/ShashankShekhar07/Fusion-client/tree/gad-6',
    live: 'http://fusion.iiitdmj.ac.in/',
  },
  {
    name: 'Live Polling System',
    description:
      'Real-time polling app for teachers and students. Teachers create and start polls; students answer within a time limit and see live results.',
    tech: ['ReactJS', 'Node.js', 'Socket.io'],
    year: '2025',
    category: 'Real-time',
    image: lp1,
    github: 'https://github.com/ShashankShekhar07/Live-Polling-System',
    live: 'https://live-polling-system-zeta-rosy.vercel.app/',
  },
  {
    name: 'Disease Prediction WebApp',
    description:
      'Machine-learning web app that predicts 3+ major diseases (diabetes, heart disease, cancer) with up to 92% accuracy using Scikit-learn models, served through an interactive Streamlit UI.',
    tech: ['Python', 'Scikit-learn', 'Streamlit', 'ML'],
    year: '2024',
    category: 'AI / ML',
  },
  {
    name: 'Wintra',
    description:
      'Full-stack e-commerce platform with vendor dashboards, cart management and Razorpay integration, with a fast, reliable Node.js + MongoDB backend.',
    tech: ['ReactJS', 'Node.js', 'Express', 'MongoDB', 'Razorpay API'],
    year: '2023 – 24',
    category: 'Full Stack',
    image: wintra,
    github: 'https://github.com/ShashankShekhar07/Wintra',
    live: 'https://wintra.netlify.app/',
  },
  {
    name: 'PawSuraksha',
    description:
      'AI-powered pet health platform with real-time monitoring, personalised care recommendations and veterinary integration for proactive, reliable pet care.',
    tech: ['ReactJS'],
    year: '2024',
    category: 'AI / ML',
    image: ps,
    live: 'https://pawsuraksha.netlify.app/',
  },
  {
    name: 'CF COP',
    description:
      'A platform that exposes cheaters and promotes fair play in Codeforces contests, including the IDs of skipped contests.',
    tech: ['ReactJS', 'Node.js', 'Express', 'MongoDB'],
    year: '2022',
    category: 'Full Stack',
    image: cfcop,
    github: 'https://github.com/ShashankShekhar07/CFcop',
    live: 'https://cfcop.netlify.app/',
  },
  {
    name: 'Drawn2Shoe',
    description:
      'A marketplace where anyone can buy or sell shoes and sneakers, with an SQL backend and an eye-catching frontend.',
    tech: ['ReactJS', 'Node.js', 'Express', 'SQL'],
    year: '2022 – 23',
    category: 'Full Stack',
    image: d2s,
    github: 'https://github.com/ShashankShekhar07/Drawn2Shoe',
  },
  {
    name: 'Portfolio Website',
    description:
      'This site. A fast, data-driven React portfolio with light/dark themes, deployed on Vercel straight from GitHub.',
    tech: ['ReactJS', 'Framer Motion', 'CSS'],
    year: '2026',
    category: 'Frontend',
    image: portfolio,
    github: 'https://github.com/ShashankShekhar07/Portfolio',
  },
];

export default projectsData;
