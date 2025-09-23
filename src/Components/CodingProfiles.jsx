import React from 'react';
import { motion } from 'framer-motion';
import { SiLeetcode, SiCodechef, SiCodeforces } from 'react-icons/si';
import { Tooltip } from 'react-tooltip';
import 'react-tooltip/dist/react-tooltip.css';
import './CodingProfiles.css';

const profiles = [
  {
    platform: 'LeetCode',
    icon: <SiLeetcode />,
    username: 'shanky74022',
    stats: {
      Max_Rating: 1984,
      Current_Rating: 1984,
      Problems_Solved: 790,      
    },
    link: 'https://leetcode.com/shanky74022',
    color: '#FFA116',
  },
  {
    platform: 'Codeforces',
    icon: <SiCodeforces />,
    username: 'shashank74022',
    stats: {
      Rank: 'Pupil',
      Max_Rating: 1389,
      Current_Rating: 1389,
      Problems_Solved: 499,
    },
    link: 'https://codeforces.com/profile/shashank74022',
    color: '#1F8ACB',
  },
  {
    platform: 'CodeChef',
    icon: <SiCodechef />,
    username: 'shashank8979',
    stats: {
      Rating: 1621,
      Stars: '3⭐',
      Problems_Solved: '149',
    },
    link: 'https://www.codechef.com/users/shashank8979',
    color: 'brown',
  },
];

const CodingProfiles = () => {
  return (
    <div className="coding-profiles-container">
      <motion.h1 
        className="text-4xl font-bold text-center mb-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Coding Profiles
      </motion.h1>
      
      <div className="profiles-grid">
        {profiles.map((profile, index) => (
          <motion.div
            key={profile.platform}
            className="profile-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            whileHover={{ scale: 1.05 }}
          >
            <a 
              href={profile.link}
              target="_blank"
              rel="noopener noreferrer"
              className="profile-link"
              data-tooltip-id={`tooltip-${index}`}
              style={{ color: profile.color }}
            >
              <div className="profile-icon">
                {profile.icon}
              </div>
              <h2 className="profile-platform">{profile.platform}</h2>
              <div className="profile-stats">
                {Object.entries(profile.stats).map(([key, value]) => (
                  <p key={key} className="stat-item">
                    {key.replace(/_/g, ' ')}: <span>{value}</span>
                  </p>
                ))}
              </div>
            </a>
            <Tooltip id={`tooltip-${index}`} place="top" content={`Click to view ${profile.platform} profile`} />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default CodingProfiles;
