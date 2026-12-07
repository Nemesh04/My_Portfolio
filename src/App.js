
import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useState
} from 'react';

import Lenis from 'lenis';

import { ThemeProvider } from './context/ThemeContext';

import Loader from './components/Loader/Loader';
import WelcomeIntro from './components/WelcomeIntro/WelcomeIntro';
import Navbar from './components/Navbar/Navbar';
import ScrollToTop from './components/ScrollToTop/ScrollToTop';
import WhatsAppChat from './components/WhatsAppChat/WhatsAppChat';

import Hero from './sections/Hero/Hero';
import About from './sections/About/About';
import EducationExperience from './sections/EducationExperience/EducationExperience';
import Skills from './sections/Skills/Skills';
import Services from './sections/Services/Services';
import Projects from './sections/Projects/Projects';
import Contact from './sections/Contact/Contact';
import Footer from './sections/Footer/Footer';

import './App.css';

const PortfolioApp = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isWelcome, setIsWelcome] = useState(false);

  // Start from top on page reload
  useLayoutEffect(() => {
    window.history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
  }, []);

  // Lenis Smooth Scroll
  useEffect(() => {
    const mediaQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );

    if (mediaQuery.matches) return;

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });

    let rafId;

    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  // Loader complete
  const handleLoaderComplete = useCallback(() => {
    setIsLoading(false);
    setIsWelcome(true);
  }, []);

  // Welcome intro complete
  const handleWelcomeComplete = useCallback(() => {
    setIsWelcome(false);
  }, []);

  return (
    <div className="app">

      {isLoading ? (
        <Loader onComplete={handleLoaderComplete} />
      ) : isWelcome ? (
        <WelcomeIntro onComplete={handleWelcomeComplete} />
      ) : (
        <>
          <Navbar />

          <main>
            <Hero />
            <About />
            <EducationExperience />
            <Skills />
            <Services />
            <Projects />
            <Contact />
          </main>

          <Footer />

          <ScrollToTop />
          <WhatsAppChat />
        </>
      )}

    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <PortfolioApp />
    </ThemeProvider>
  );
}

export default App;
