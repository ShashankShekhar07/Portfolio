import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';
import Home from './Components/Home';
import useTheme from './hooks/useTheme';

// The PDF viewer is heavy, so it only loads when someone opens /resume.
const Resume = lazy(() => import('./Components/Resume'));

// Old URLs from the previous version of the site → matching section.
const LEGACY = {
  '/about/*': 'about',
  '/services': 'services',
  '/projects': 'projects',
  '/coding': 'coding',
  '/contact': 'contact',
  '/skills': 'skills',
  '/experience': 'experience',
};

export default function App() {
  const [theme, toggleTheme] = useTheme();

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <div className="bg-decor" aria-hidden="true" />
        <Navbar theme={theme} onToggleTheme={toggleTheme} />
        <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/resume" element={<Resume />} />
            {Object.entries(LEGACY).map(([path, id]) => (
              <Route key={path} path={path} element={<Navigate to={{ pathname: '/', hash: `#${id}` }} replace />} />
            ))}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
        <Footer />
      </BrowserRouter>
    </MotionConfig>
  );
}
