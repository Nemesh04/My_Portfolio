
import React from 'react';
import {
  ArrowUp,
  Mail,
  MapPin,
} from 'lucide-react';

import { motion, MotionConfig } from 'motion/react';

import './Footer.css';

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

              <div className="footer-socials">

                <motion.a
                  href="https://github.com/Nemesh04"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  title="GitHub"
                  {...socialHover}
                >
                  GH
                </motion.a>

                <motion.a
                  href="https://linkedin.com/in/nemesh-sahu-08608a3a5"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                  {...socialHover}
                >
                  in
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
