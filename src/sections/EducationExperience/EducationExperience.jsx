
import React, { useState } from 'react';
import {
  GraduationCap,
  BriefcaseBusiness,
  CalendarDays,
  MapPin
} from 'lucide-react';

import { motion, AnimatePresence, MotionConfig } from 'motion/react';

import './EducationExperience.css';

const education = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institute: 'RITEE College, Raipur',
    university: 'Chhattisgarh Swami Vivekanand Technical University (CSVTU)',
    duration: '2024 – 2026',
    result: '69.2%',
    location: 'Raipur, Chhattisgarh',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institute: 'Pragati College, Raipur',
    university: 'Pt. Ravishankar Shukla University (PRSU)',
    duration: '2020 – 2023',
    result: '75%',
    location: 'Raipur, Chhattisgarh',
  },
];

const experience = [
  {
    role: 'Python Full Stack Developer Intern',
    company: 'YashviTech',
    duration: '12 Feb 2026 – Present',
    location: 'Raipur, Chhattisgarh',
    description:
      'Working on real-world web application development, focusing on Python, Django, React.js and REST APIs.',
    responsibilities: [
      'Developing frontend interfaces using React.js.',
      'Building backend functionality using Python and Django.',
      'Working with REST APIs and database operations.',
      'Collaborating on practical development projects.',
    ],
  },
];

const headingVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: 'easeOut',
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, x: 35 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.55,
      ease: 'easeOut',
    },
  },
  exit: {
    opacity: 0,
    x: -20,
    transition: { duration: 0.2 },
  },
};

const EducationExperience = () => {
  const [activeTab, setActiveTab] = useState('education');

  const activeItems =
    activeTab === 'education' ? education : experience;

  return (
    <MotionConfig reducedMotion="user">

      <section
        className="timeline-section section-padding"
        id="education-experience"
      >
        <div className="container">

          {/* SECTION HEADING */}

          <motion.div
            className="timeline-heading"
            variants={headingVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.span
              className="section-eyebrow"
              variants={itemVariants}
            >
              MY BACKGROUND
            </motion.span>

            <motion.h2
              className="section-title"
              variants={itemVariants}
            >
              Education & <span>Experience</span>
            </motion.h2>

            <motion.p variants={itemVariants}>
              My academic journey and professional experience.
            </motion.p>
          </motion.div>

          {/* TIMELINE TABS */}

          <motion.div
            className="timeline-tabs"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5 }}
          >
            <motion.button
              type="button"
              className={activeTab === 'education' ? 'active' : ''}
              onClick={() => setActiveTab('education')}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={{ duration: 0.2 }}
            >
              <GraduationCap size={18} />
              Education
            </motion.button>

            <motion.button
              type="button"
              className={activeTab === 'experience' ? 'active' : ''}
              onClick={() => setActiveTab('experience')}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={{ duration: 0.2 }}
            >
              <BriefcaseBusiness size={18} />
              Experience
            </motion.button>
          </motion.div>

          {/* TIMELINE CONTENT */}

          <div className="timeline-content">

            <AnimatePresence mode="wait">

              <motion.div
                key={activeTab}
                className="timeline-list"
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: 0.18,
                    },
                  },
                }}
                initial="hidden"
                animate="visible"
                exit="hidden"
              >

                {activeItems.map((item, index) => (
                  <motion.article
                    className="timeline-card"
                    key={`${activeTab}-${index}`}
                    variants={cardVariants}
                    whileHover={{
                      y: -5,
                      borderColor: 'rgba(201, 154, 69, 0.55)',
                      boxShadow: '0 12px 35px rgba(201, 154, 69, 0.12)',
                    }}
                    transition={{ duration: 0.25 }}
                  >

                    <div className="timeline-marker">
                      {activeTab === 'education' ? (
                        <GraduationCap size={19} />
                      ) : (
                        <BriefcaseBusiness size={19} />
                      )}
                    </div>

                    <div className="timeline-card-content">

                      <span className="timeline-duration">
                        <CalendarDays size={15} />
                        {item.duration}
                      </span>

                      <h3>
                        {activeTab === 'education'
                          ? item.degree
                          : item.role}
                      </h3>

                      <h4>
                        {activeTab === 'education'
                          ? item.institute
                          : item.company}
                      </h4>

                      {activeTab === 'education' ? (
                        <p className="timeline-university">
                          {item.university}
                        </p>
                      ) : (
                        <p className="timeline-description">
                          {item.description}
                        </p>
                      )}

                      <div className="timeline-meta">
                        <span>
                          <MapPin size={14} />
                          {item.location}
                        </span>

                        {activeTab === 'education' && (
                          <span className="timeline-result">
                            {item.result}
                          </span>
                        )}
                      </div>

                      {activeTab === 'experience' && (
                        <motion.ul
                          className="timeline-responsibilities"
                          variants={{
                            hidden: {},
                            visible: {
                              transition: {
                                staggerChildren: 0.12,
                              },
                            },
                          }}
                        >
                          {item.responsibilities.map((task, taskIndex) => (
                            <motion.li
                              key={taskIndex}
                              variants={itemVariants}
                            >
                              {task}
                            </motion.li>
                          ))}
                        </motion.ul>
                      )}

                    </div>
                  </motion.article>
                ))}

              </motion.div>

            </AnimatePresence>

          </div>

        </div>
      </section>

    </MotionConfig>
  );
};

export default EducationExperience;
