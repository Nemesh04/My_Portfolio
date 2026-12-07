
import React from 'react';
import {
  Code2,
  Server,
  Database,
  Workflow,
  Wrench,
  Braces,
  Globe,
  Monitor,
  Smartphone,
  Layers,
  ShieldCheck,
  GitBranch,
  Terminal,
  Mail,
  CreditCard,
  Send,
  AppWindow,
} from 'lucide-react';

import { motion, MotionConfig } from 'motion/react';

import './Skills.css';

const skillCategories = [
  {
    title: 'Frontend Development',
    icon: <Code2 size={22} />,
    skills: [
      { name: 'React.js', icon: <Code2 /> },
      { name: 'JavaScript', icon: <Braces /> },
      { name: 'HTML5', icon: <Globe /> },
      { name: 'CSS3', icon: <Layers /> },
      { name: 'Responsive Design', icon: <Smartphone /> },
      { name: 'Ant Design', icon: <AppWindow /> },
    ],
  },
  {
    title: 'Backend Development',
    icon: <Server size={22} />,
    skills: [
      { name: 'Python', icon: <Terminal /> },
      { name: 'Django', icon: <Server /> },
      { name: 'Django REST Framework', icon: <Workflow /> },
      { name: 'REST APIs', icon: <Globe /> },
      { name: 'CRUD Operations', icon: <Database /> },
      { name: 'Authentication', icon: <ShieldCheck /> },
    ],
  },
  {
    title: 'Database',
    icon: <Database size={22} />,
    skills: [
      { name: 'SQLite', icon: <Database /> },
    ],
  },
  {
    title: 'Integration',
    icon: <Workflow size={22} />,
    skills: [
      { name: 'Razorpay', icon: <CreditCard /> },
      { name: 'SMTP / Email', icon: <Mail /> },
      { name: 'EmailJS', icon: <Send /> },
      { name: 'API Integration', icon: <Workflow /> },
    ],
  },
  {
    title: 'Tools & Technologies',
    icon: <Wrench size={22} />,
    skills: [
      { name: 'Git', icon: <GitBranch /> },
      { name: 'GitHub', icon: <GitBranch /> },
      { name: 'GitHub Desktop', icon: <Monitor /> },
      { name: 'VS Code', icon: <Code2 /> },
      { name: 'Postman', icon: <Globe /> },
      { name: 'Thunder Client', icon: <Terminal /> },
    ],
  },
];

const headingVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      staggerChildren: 0.15,
    },
  },
};

const fadeUpVariants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: 'easeOut',
    },
  },
};

const categoryVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      staggerChildren: 0.07,
    },
  },
};

const skillVariants = {
  hidden: {
    opacity: 0,
    y: 12,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: 'easeOut',
    },
  },
};

const Skills = () => {
  return (
    <MotionConfig reducedMotion="user">

      <section className="skills-section section-padding" id="skills">
        <div className="container">

          {/* SECTION HEADING */}

          <motion.div
            className="skills-heading"
            variants={headingVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.span
              className="section-eyebrow"
              variants={fadeUpVariants}
            >
              MY TECHNICAL EXPERTISE
            </motion.span>

            <motion.h2
              className="section-title"
              variants={fadeUpVariants}
            >
              Skills & <span>Technologies</span>
            </motion.h2>

            <motion.p variants={fadeUpVariants}>
              Technologies and tools I use to design, develop
              and build modern web applications.
            </motion.p>
          </motion.div>

          {/* SKILLS GRID */}

          <motion.div
            className="skills-grid"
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
            viewport={{ once: true, amount: 0.12 }}
          >

            {skillCategories.map((category, index) => (
              <motion.div
                className="skill-category-card"
                key={category.title}
                variants={categoryVariants}
                whileHover={{
                  y: -6,
                  borderColor: 'rgba(201, 154, 69, 0.55)',
                  boxShadow: '0 14px 38px rgba(201, 154, 69, 0.10)',
                }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
              >

                <motion.div
                  className="skill-category-heading"
                  variants={fadeUpVariants}
                >

                  <motion.div
                    className="skill-category-icon"
                    whileHover={{
                      scale: 1.1,
                      rotate: 5,
                    }}
                    transition={{
                      type: 'spring',
                      stiffness: 300,
                      damping: 15,
                    }}
                  >
                    {category.icon}
                  </motion.div>

                  <div>
                    <span className="skill-category-number">
                      CATEGORY 0{index + 1}
                    </span>

                    <h3>{category.title}</h3>
                  </div>

                </motion.div>

                <motion.div
                  className="skill-items"
                  variants={{
                    hidden: {},
                    visible: {
                      transition: {
                        staggerChildren: 0.07,
                      },
                    },
                  }}
                >

                  {category.skills.map((skill) => (
                    <motion.div
                      className="skill-item"
                      key={skill.name}
                      variants={skillVariants}
                      whileHover={{
                        y: -3,
                        borderColor: 'rgba(201, 154, 69, 0.5)',
                        color: '#E8B85B',
                      }}
                      transition={{ duration: 0.2 }}
                    >

                      <motion.span
                        className="skill-item-icon"
                        whileHover={{ scale: 1.15 }}
                        transition={{
                          type: 'spring',
                          stiffness: 350,
                          damping: 15,
                        }}
                      >
                        {React.cloneElement(skill.icon, { size: 17 })}
                      </motion.span>

                      <span>{skill.name}</span>

                    </motion.div>
                  ))}

                </motion.div>

              </motion.div>
            ))}

          </motion.div>

        </div>
      </section>

    </MotionConfig>
  );
};

export default Skills;
