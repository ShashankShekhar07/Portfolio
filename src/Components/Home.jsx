import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from './Hero';
import About from './About';
import Experience from './Experience';
import Skills from './Skills';
import Projects from './Projects';
import CodingProfiles from './CodingProfiles';
import Achievements from './Achievements';
import Services from './Services';
import Contact from './Contact';

export default function Home() {
  const location = useLocation();

  // Scroll to #section when navigating from another page or clicking a nav link.
  useEffect(() => {
    if (!location.hash) return;
    const el = document.getElementById(location.hash.slice(1));
    if (el) requestAnimationFrame(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  }, [location.hash, location.key]);

  return (
    <main id="main">
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <CodingProfiles />
      <Achievements />
      <Services />
      <Contact />
    </main>
  );
}
