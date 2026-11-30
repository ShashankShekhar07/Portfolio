// ─────────────────────────────────────────────────────────────
//  ACHIEVEMENTS. `link` is optional.
// ─────────────────────────────────────────────────────────────
import { FiAward, FiTrendingUp, FiStar, FiCode } from 'react-icons/fi';

const achievementsData = [
  {
    title: 'Smart India Hackathon 2024 Finalist',
    detail: 'Problem statement SIH-1742: AI-driven restructuring of 1.45 lakh schools with non-standard grade configurations (UDISE+).',
    icon: FiAward,
    link: 'https://www.sih.gov.in/',
  },
  {
    title: 'Knight on LeetCode',
    detail: 'Peak rating 2009 with 960+ problems solved.',
    icon: FiTrendingUp,
    link: 'https://leetcode.com/shanky74022',
  },
  {
    title: 'AIR 5, SWAYAM Advanced Computer Networks',
    detail: 'All-India Rank 5 in the NPTEL/SWAYAM course (Jan – Apr 2025).',
    icon: FiStar,
  },
  {
    title: 'Pupil on Codeforces · 3★ on CodeChef',
    detail: 'Ratings 1389 and 1621, with 500+ problems solved across both.',
    icon: FiCode,
  },
];

export default achievementsData;
