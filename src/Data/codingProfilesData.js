// ─────────────────────────────────────────────────────────────
//  CODING PROFILES. Update ratings / solved counts here.
//  `solved` is a number; the total across platforms is computed automatically.
// ─────────────────────────────────────────────────────────────
import { SiLeetcode, SiCodechef, SiCodeforces } from 'react-icons/si';

const codingProfilesData = [
  {
    platform: 'LeetCode',
    icon: SiLeetcode,
    username: 'shanky74022',
    rank: 'Knight',
    rating: 2009,
    maxRating: 2009,
    solved: 960,
    link: 'https://leetcode.com/shanky74022',
    color: '#FFA116',
  },
  {
    platform: 'Codeforces',
    icon: SiCodeforces,
    username: 'shashank74022',
    rank: 'Pupil',
    rating: 1389,
    maxRating: 1389,
    solved: 499,
    link: 'https://codeforces.com/profile/shashank74022',
    color: '#1F8ACB',
  },
  {
    platform: 'CodeChef',
    icon: SiCodechef,
    username: 'shashank8979',
    rank: '3★',
    rating: 1621,
    maxRating: 1621,
    solved: 149,
    link: 'https://www.codechef.com/users/shashank8979',
    color: '#B07A50',
  },
];

export default codingProfilesData;
