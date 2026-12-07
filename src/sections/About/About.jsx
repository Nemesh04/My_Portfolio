
import React from 'react';
import {
  ArrowUpRight,
  Code2,
  Database,
  Globe,
  Layers,
  Server,
  Terminal,
  Cpu,
} from 'lucide-react';

import { motion, MotionConfig } from 'motion/react';
import './About.css';

const technologies = [
  {
    name: 'Python',
    icon: <Code2 size={25} />,
    className: 'tech-python',
    angle: 0,
  },
  {
    name: 'Django',
    icon: <Terminal size={25} />,
    className: 'tech-django',
    angle: 60,
  },
  {
    name: 'React',
    icon: <Layers size={25} />,
    className: 'tech-react',
    angle: 120,
  },
  {
    name: 'JavaScript',
    icon: <Globe size={25} />,
    className: 'tech-javascript',
    angle: 180,
  },
  {
    name: 'REST API',
    icon: <Server size={25} />,
    className: 'tech-api',
    angle: 240,
  },
  {
    name: 'Database',
    icon: <Database size={25} />,
    className: 'tech-database',
    angle: 300,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const fadeUpVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: 'easeOut',
    },
  },
};

const About = () => {
  return (
    <MotionConfig reducedMotion="user">

      <section className="about-section section-padding" id="about">
        <div className="container">

          {/* SECTION HEADING */}

          <motion.div
            className="about-heading"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.span
              className="section-eyebrow"
              variants={fadeUpVariants}
            >
              GET TO KNOW ME
            </motion.span>

            <motion.h2
              className="section-title"
              variants={fadeUpVariants}
            >
              About <span>Me</span>
            </motion.h2>

            <motion.p
              className="about-subtitle"
              variants={fadeUpVariants}
            >
              A little introduction about my journey, mindset and passion
              for building digital experiences.
            </motion.p>
          </motion.div>

          {/* ABOUT CONTENT */}

          <div className="about-content">

            {/* LEFT CONTENT */}

            <motion.div
              className="about-main"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
            >
              <motion.span
                className="about-greeting"
                variants={fadeUpVariants}
              >
                HELLO, I'M NEMESH
              </motion.span>

              <motion.h3 variants={fadeUpVariants}>
                Turning Ideas Into
                <span> Digital Experiences.</span>
              </motion.h3>

              <motion.p variants={fadeUpVariants}>
                I'm Nemesh Sahu, a Full Stack Web Developer from Raipur,
                Chhattisgarh, India. I enjoy creating modern, responsive
                and user-friendly web applications.
              </motion.p>

              <motion.p variants={fadeUpVariants}>
                My development journey focuses on Python, Django,
                React.js and REST APIs. I enjoy working on both frontend
                and backend development, understanding how different
                technologies work together to build complete applications.
              </motion.p>

              <motion.p variants={fadeUpVariants}>
                I believe in continuous learning, writing clean code
                and building practical solutions that create a meaningful
                user experience.
              </motion.p>

              <motion.a
                href="#contact"
                className="about-connect-link"
                variants={fadeUpVariants}
                whileHover={{
                  x: 6,
                  color: '#E8B85B',
                }}
                whileTap={{
                  scale: 0.97,
                }}
                transition={{ duration: 0.2 }}
              >
                Let's Connect <ArrowUpRight size={18} />
              </motion.a>
            </motion.div>

            {/* RIGHT FLOATING TECH STACK */}

            <motion.div
              className="about-tech-visual"
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >

              <div className="tech-visual-heading">
                <span className="tech-live-dot"></span>
                TECHNOLOGIES I WORK WITH
              </div>

              <div className="tech-orbit-scene">

                {/* ORBIT RINGS */}

                <div className="tech-orbit orbit-one"></div>
                <div className="tech-orbit orbit-two"></div>
                <div className="tech-orbit orbit-three"></div>

                {/* CENTER ELEMENT */}

                <motion.div
                  className="tech-center"
                  animate={{
                    y: [0, -9, 0],
                    boxShadow: [
                      '0 0 25px rgba(201,154,69,0.12)',
                      '0 0 50px rgba(201,154,69,0.28)',
                      '0 0 25px rgba(201,154,69,0.12)',
                    ],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  <Cpu size={38} />
                  <strong>FULL STACK</strong>
                  <span>DEVELOPER</span>
                </motion.div>

                {/* FLOATING TECHNOLOGIES */}

                {technologies.map((tech, index) => (
                  <motion.div
                    key={tech.name}
                    className={`tech-floating-card ${tech.className}`}
                    style={{
                      '--tech-angle': `${tech.angle}deg`,
                    }}
                    animate={{
                      y: [0, -12, 0],
                      rotate: [0, 3, 0, -3, 0],
                    }}
                    transition={{
                      duration: 3 + index * 0.35,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: index * 0.2,
                    }}
                    whileHover={{
                      scale: 1.13,
                      zIndex: 5,
                    }}
                  >
                    <div className="tech-floating-icon">
                      {tech.icon}
                    </div>

                    <span>{tech.name}</span>
                  </motion.div>
                ))}

                {/* CENTER DECORATION */}

                <div className="tech-orbit-glow"></div>

              </div>

              <div className="tech-visual-footer">
                <span>BUILD</span>
                <i></i>
                <span>CREATE</span>
                <i></i>
                <span>INNOVATE</span>
              </div>

            </motion.div>

          </div>
        </div>
      </section>

    </MotionConfig>
  );
};

export default About;
