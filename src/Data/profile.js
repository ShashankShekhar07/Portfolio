// ─────────────────────────────────────────────────────────────
//  PROFILE — your name, intro, links and "About me" text.
//  Edit this file and push to GitHub; Vercel redeploys automatically.
// ─────────────────────────────────────────────────────────────

const profile = {
  name: 'Shashank Shekhar',
  firstName: 'Shashank',
  initials: 'SS',

  // Rotating titles in the hero (typing effect)
  roles: [
    'AI Native Software Developer',
    'Backend Engineer',
    'Full-Stack Developer',
    'Salesforce Developer',
  ],

  headline:
    'I build reliable backend systems, enterprise Salesforce apps and clean full-stack products, from microservices and event-driven pipelines to polished React interfaces.',

  currentRole: 'AI Native Software Developer',
  currentCompany: 'Accenture',
  location: 'Bengaluru, India',
  hometown: 'Dehradun, Uttarakhand',
  openToWork: false, // set true to show an "Open to opportunities" badge

  email: 'shanky74022@gmail.com',
  phone: '', // e.g. '+91-7452998422'. Leave empty to keep it off the site

  // Put the latest resume at /public/resume.pdf (same file name) to update it.
  resumeUrl: '/resume.pdf',
  resumeFileName: 'Shashank_Shekhar_Resume.pdf',

  socials: {
    github: 'https://github.com/ShashankShekhar07',
    linkedin: 'https://www.linkedin.com/in/shashank-shekhar-a70664258/',
    leetcode: 'https://leetcode.com/shanky74022',
    instagram: 'https://www.instagram.com/shashank_shekhar0710/',
  },

  // "About me" paragraphs. **text** renders bold.
  about: [
    "I'm Shashank, a software developer and a **2026 Computer Science graduate from IIIT Jabalpur** (CGPA 8.6). I currently work as an **AI Native Software Developer at Accenture** in Bengaluru, building enterprise Salesforce applications with Apex, LWC and SOQL across Data, Sales, Service and Experience Cloud.",
    'Before that I was a **Backend Intern at FinacPlus**, where I worked on production Node.js microservices for a fintech lending platform. I took backend test coverage from 0% to 83%, designed a loader that centralised ~40 SDKs, and built event-driven loan archival on GCP Pub/Sub. At **Keploy** I hardened CI/CD pipelines for integration testing.',
    "I care about systems that are easy to reason about, well tested and pleasant to use. Outside work I'm a competitive programmer: **Knight on LeetCode** with 1,600+ problems solved across platforms.",
  ],

  // Quick numbers shown in the About section
  stats: [
    { value: '3+', label: 'Industry roles' },
    { value: '1600+', label: 'DSA problems solved' },
    { value: '2009', label: 'LeetCode rating' },
    { value: '8.6', label: 'B.Tech CGPA' },
  ],
};

export default profile;
