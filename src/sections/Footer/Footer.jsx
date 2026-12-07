
import React from 'react';
import {
  ArrowUp,
  Mail,
  MapPin,
} from 'lucide-react';

import { motion, MotionConfig } from 'motion/react';

import './Footer.css';

// GitHub Brand Icon - Same as Hero
const GithubIcon = ({ size = 23 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.08c-3.1.67-3.75-1.32-3.75-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.7-1.49-2.47-.28-5.07-1.24-5.07-5.5 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.99 0 4.27-2.6 5.21-5.08 5.49.4.35.75 1.02.75 2.06V22c0 .29.2.64.76.53A11.1 11.1 0 0 0 12 .9Z" />
  </svg>
);

// LinkedIn Brand Icon - Same as Hero
const LinkedinIcon = ({ size = 23 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.74H4.96V9.18h2.97v9.56ZM6.44 7.87a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12.3 10.87h-2.97v-4.65c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.73H9.46V9.18h2.85v1.31h.04c.4-.75 1.37-1.55 2.82-1.55 3.01 0 3.57 1.98 3.57 4.55v5.25Z" />
  </svg>
);

const fadeUpVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const linkHover = {
    whileHover: {
      x: 5,
      color: '#E8B85B',
    },
    transition: { duration: 0.2 },
  };

  const socialHover = {
    whileHover: { y: -5, scale: 1.08 },
    whileTap: { scale: 0.94 },
    transition: { duration: 0.2 },
  };

  return (
    <MotionConfig reducedMotion="user">
      <footer className="footer-section">

        <div className="container footer-container">

          {/* MAIN FOOTER */}

          <motion.div
            className="footer-main"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.15,
                },
              },
            }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >

            {/* BRAND */}

            <motion.div
              className="footer-brand"
              variants={fadeUpVariants}
            >
              <motion.a
                href="#home"
                className="footer-logo"
                whileHover={{ scale: 1.1, rotate: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                N<span>.</span>
              </motion.a>

              <h3>NEMESH SAHU</h3>

              <p>
                Full Stack Web Developer passionate about
                building modern, user-friendly and impactful
                web applications.
              </p>

              <motion.span
                className="footer-opportunity"
                whileHover={{ scale: 1.03 }}
              >
                <span></span>
                Open to Opportunities
              </motion.span>
            </motion.div>

            {/* QUICK LINKS */}

            <motion.div
              className="footer-links"
              variants={fadeUpVariants}
            >
              <h4>Quick Links</h4>

              <motion.a href="#home" {...linkHover}>Home</motion.a>
              <motion.a href="#about" {...linkHover}>About</motion.a>
              <motion.a href="#skills" {...linkHover}>Skills</motion.a>
              <motion.a href="#services" {...linkHover}>Services</motion.a>
              <motion.a href="#projects" {...linkHover}>Projects</motion.a>
              <motion.a href="#contact" {...linkHover}>Contact</motion.a>
            </motion.div>

            {/* SERVICES */}

            <motion.div
              className="footer-links"
              variants={fadeUpVariants}
            >
              <h4>Services</h4>

              <motion.a href="#services" {...linkHover}>
                Frontend Development
              </motion.a>

              <motion.a href="#services" {...linkHover}>
                Backend Development
              </motion.a>

              <motion.a href="#services" {...linkHover}>
                Full Stack Development
              </motion.a>

              <motion.a href="#services" {...linkHover}>
                API Integration
              </motion.a>

              <motion.a href="#services" {...linkHover}>
                Web Applications
              </motion.a>
            </motion.div>

            {/* CONTACT */}

            <motion.div
              className="footer-contact"
              variants={fadeUpVariants}
            >
              <h4>Get in Touch</h4>

              <motion.a
                href="mailto:nemeshsahu04@gmail.com"
                {...linkHover}
              >
                <Mail size={16} />
                nemeshsahu04@gmail.com
              </motion.a>

              <span>
                <MapPin size={16} />
                Raipur, Chhattisgarh, India
              </span>

              {/* SOCIAL LINKS */}

              <div className="footer-socials">

                <motion.a
                  href="https://github.com/Nemesh04"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  title="GitHub"
                  {...socialHover}
                >
                  <GithubIcon size={19} />
                </motion.a>

                <motion.a
                  href="https://linkedin.com/in/nemesh-sahu-08608a3a5"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                  {...socialHover}
                >
                  <LinkedinIcon size={19} />
                </motion.a>

              </div>
            </motion.div>

          </motion.div>

          {/* COPYRIGHT */}

          <motion.div
            className="footer-bottom"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span>
              © {currentYear} Nemesh Sahu. All Rights Reserved.
            </span>

            <span className="footer-made">
              Designed & Developed with passion.
            </span>

            <motion.button
              type="button"
              className="footer-top-button"
              onClick={scrollToTop}
              aria-label="Back to top"
              title="Back to top"
              whileHover={{
                y: -5,
                scale: 1.08,
                boxShadow: '0 6px 20px rgba(201, 154, 69, 0.2)',
              }}
              whileTap={{ scale: 0.92 }}
            >
              <ArrowUp size={18} />
            </motion.button>
          </motion.div>

          {/* WATERMARK */}

          <motion.div
            className="footer-watermark"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            NEMESH SAHU
          </motion.div>

        </div>
      </footer>
    </MotionConfig>
  );
};

export default Footer;
