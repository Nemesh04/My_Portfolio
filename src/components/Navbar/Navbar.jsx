
import React, { useEffect, useState } from 'react';
import {
  Menu,
  X,
  Sun,
  Moon,
  Download,
  ArrowUpRight
} from 'lucide-react';

import { useTheme } from '../../context/ThemeContext';
import './Navbar.css';

const navLinks = [
  { name: 'Home', id: 'home' },
  { name: 'About', id: 'about' },
  { name: 'Skills', id: 'skills' },
  { name: 'Services', id: 'services' },
  { name: 'Projects', id: 'projects' },
  { name: 'Contact', id: 'contact' }
];

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      const currentPosition = window.scrollY + 160;

      navLinks.forEach((link) => {
        const section = document.getElementById(link.id);

        if (
          section &&
          currentPosition >= section.offsetTop &&
          currentPosition < section.offsetTop + section.offsetHeight
        ) {
          setActiveSection(link.id);
        }
      });
    };

    window.addEventListener('scroll', handleScroll, {
      passive: true
    });

    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 850) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleNavigation = (id) => {
    setMenuOpen(false);

    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>

      <div className="container navbar-container">

        {/* LOGO */}
        <a
          href="#home"
          className="navbar-brand"
          onClick={(event) => {
            event.preventDefault();
            handleNavigation('home');
          }}
        >
          <span className="brand-logo">N</span>

          <span className="brand-name">
            NEMESH<span> SAHU</span>
          </span>
        </a>

        {/* DESKTOP NAVIGATION */}
        <nav className={`navbar-links ${menuOpen ? 'nav-open' : ''}`}>
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={
                activeSection === link.id ? 'nav-link active' : 'nav-link'
              }
              onClick={(event) => {
                event.preventDefault();
                handleNavigation(link.id);
              }}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* RIGHT ACTIONS */}
        <div className="navbar-actions">

          <a
            href="/Nemesh-Sahu-Resume.pdf"
            className="navbar-resume"
            download
          >
            <Download size={15} />
            <span>Download CV</span>
          </a>

          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title="Toggle theme"
          >
            {theme === 'dark' ? (
              <Sun size={19} />
            ) : (
              <Moon size={19} />
            )}
          </button>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>

        </div>

      </div>

      {/* MOBILE CONTACT CTA */}
      <div className={`mobile-menu-footer ${menuOpen ? 'footer-open' : ''}`}>
        <a
          href="#contact"
          onClick={(event) => {
            event.preventDefault();
            handleNavigation('contact');
          }}
        >
          Let's Connect <ArrowUpRight size={16} />
        </a>
      </div>

    </header>
  );
};

export default Navbar;
