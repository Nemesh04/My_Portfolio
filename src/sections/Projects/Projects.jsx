
import React, { useState } from 'react';
import {
  ArrowUpRight,
  ExternalLink,
} from 'lucide-react';

import {
  motion,
  AnimatePresence,
  MotionConfig,
} from 'motion/react';

import cogneuroImage from '../../assets/images/projects/cogneuro.jpg';
import ddcImage from '../../assets/images/projects/ddc.jpg';
import shopeaseImage from '../../assets/images/projects/shopease.png';
import nexoraImage from '../../assets/images/projects/nexora.png';
import labourImage from '../../assets/images/projects/labour.png';

import './Projects.css';

const projects = [
  {
    number: '01',
    title: 'CogNeuro MedLab - NIT Raipur',
    category: 'Healthcare / Medical Laboratory Website',
    filterCategory: 'Frontend',
    description:
      'A professional healthcare website designed to present medical and neuroscience-related services with a clean and user-friendly experience.',
    technologies: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'EmailJS'],
    image: cogneuroImage,
    link: 'https://cogneuromed.com/',
    type: 'live',
    label: 'Live Project',
    theme: 'cogneuro',
  },
  {
    number: '02',
    title: 'ShopEase',
    category: 'E-Commerce Website',
    filterCategory: 'Frontend',
    description:
      'A modern and premium e-commerce website featuring product browsing, shopping cart, wishlist, user authentication, checkout, order management and a responsive shopping experience.',
    technologies: [
      'React.js',
      'JavaScript',
      'CSS3',
      'Ant Design',
      'React Router',
      'Context API',
      'LocalStorage',
    ],
    image: shopeaseImage,
    link: 'https://shopease-ruby.vercel.app/',
    type: 'live',
    label: 'Live Project',
    theme: 'shopease',
  },
  {
    number: '03',
    title: 'DDC Consultancy',
    category: 'Business Consultancy Website',
    filterCategory: 'Full Stack',
    description:
      'A business consultancy website focused on presenting professional services and providing visitors with an accessible browsing experience.',
    technologies: [
      'React.js',
      'JavaScript',
      'HTML5',
      'CSS3',
      'Python',
      'Django',
      'SQLite3',
      'Google Maps API',
    ],
    image: ddcImage,
    link: 'https://ddcconsultancy.in/',
    type: 'live',
    label: 'Live Project',
    theme: 'ddc',
  },
  {
    number: '04',
    title: 'Nexora Jewellery ERP',
    category: 'Enterprise Application',
    filterCategory: 'Full Stack',
    description:
      'An ongoing team-based jewellery ERP project designed to manage business operations, inventory, billing and other store activities.',
    technologies: [
      'React.js',
      'Ant Design',
      'Python',
      'Django REST Framework',
      'SQLite3',
      'JWT',
      'Razorpay',
      'AI Integration',
    ],
    image: nexoraImage,
    link: null,
    type: 'ongoing',
    label: 'Ongoing Project',
    theme: 'nexora',
  },
  {
    number: '05',
    title: 'LABOUR-LINK',
    category: 'Labour Management Platform',
    filterCategory: 'Full Stack',
    description:
      'A web-based platform connecting workers with users. It includes user and staff registration, authentication, staff profiles, labour search and payment-based contact access.',
    technologies: [
      'React.js',
      'JavaScript',
      'HTML5',
      'CSS3',
      'Python',
      'Django',
      'REST API',
      'SQLite3',
      'Razorpay',
    ],
    image: labourImage,
    link: null,
    type: 'ongoing',
    label: 'In Development',
    theme: 'labour',
  },
];

const filters = ['All', 'Frontend', 'Backend', 'Full Stack'];

const headingVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, staggerChildren: 0.15 },
  },
};

const fadeUpVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: 'easeOut' },
  },
};

const projectVariants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: 'easeOut' },
  },
  exit: {
    opacity: 0,
    y: 20,
    scale: 0.97,
    transition: { duration: 0.25 },
  },
};

const Projects = () => {
  const [showAll, setShowAll] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter(
          (project) => project.filterCategory === activeFilter
        );

  const visibleProjects = showAll
    ? filteredProjects
    : filteredProjects.slice(0, 4);

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
    setShowAll(false);
  };

  // Open live project website
  const handleProjectClick = (project) => {
    if (!project.link) return;

    window.open(project.link, '_blank', 'noopener,noreferrer');
  };

  // Keyboard accessibility
  const handleProjectKeyDown = (event, project) => {
    if (
      project.link &&
      (event.key === 'Enter' || event.key === ' ')
    ) {
      event.preventDefault();
      handleProjectClick(project);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <section className="projects-section section-padding" id="projects">
        <div className="container">

          {/* SECTION HEADING */}

          <motion.div
            className="projects-heading"
            variants={headingVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.span
              className="section-eyebrow"
              variants={fadeUpVariants}
            >
              MY RECENT WORK
            </motion.span>

            <motion.h2
              className="section-title"
              variants={fadeUpVariants}
            >
              Featured <span>Projects</span>
            </motion.h2>

            <motion.p variants={fadeUpVariants}>
              A selection of projects showcasing my development
              experience, technical skills and practical work.
            </motion.p>
          </motion.div>

          {/* PROJECT FILTERS */}

          <motion.div
            className="projects-filters"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5 }}
          >
            {filters.map((filter) => (
              <motion.button
                key={filter}
                type="button"
                className={`project-filter-btn ${
                  activeFilter === filter ? 'active' : ''
                }`}
                onClick={() => handleFilterChange(filter)}
                aria-pressed={activeFilter === filter}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.96 }}
                transition={{ duration: 0.2 }}
              >
                {filter}
              </motion.button>
            ))}
          </motion.div>

          {/* PROJECTS GRID */}

          <motion.div className="projects-grid" layout>
            <AnimatePresence mode="popLayout" initial={false}>
              {visibleProjects.map((project) => (
                <motion.article
                  className={`project-card ${
                    project.link ? 'project-card-clickable' : ''
                  }`}
                  key={project.number}
                  layout
                  variants={projectVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  onClick={() => handleProjectClick(project)}
                  onKeyDown={(event) =>
                    handleProjectKeyDown(event, project)
                  }
                  role={project.link ? 'link' : undefined}
                  tabIndex={project.link ? 0 : undefined}
                  aria-label={
                    project.link
                      ? `Visit ${project.title} website`
                      : undefined
                  }
                  whileHover={{
                    y: -8,
                    borderColor: 'rgba(201, 154, 69, 0.6)',
                    boxShadow: '0 16px 40px rgba(201, 154, 69, 0.12)',
                  }}
                  transition={{
                    layout: {
                      duration: 0.4,
                      ease: 'easeInOut',
                    },
                    duration: 0.25,
                  }}
                >

                  {/* PROJECT IMAGE */}

                  <div className="project-image-wrapper">
                    {project.image ? (
                      <motion.img
                        className="project-image"
                        src={project.image}
                        alt={`${project.title} project preview`}
                        loading="lazy"
                        whileHover={{ scale: 1.06 }}
                        transition={{ duration: 0.4 }}
                      />
                    ) : (
                      <div className="project-image-placeholder">
                        <span>{project.title}</span>
                      </div>
                    )}

                    <span className={`project-image-badge ${project.type}`}>
                      {project.label}
                    </span>

                    <span className="project-image-number">
                      {project.number}
                    </span>
                  </div>

                  {/* PROJECT DETAILS */}

                  <div className="project-details">
                    <div className="project-title-row">
                      <h3>{project.title}</h3>

                      <span className={`project-badge ${project.type}`}>
                        {project.type === 'live' ? 'Live' : 'Ongoing'}
                      </span>
                    </div>

                    <p className="project-category">
                      {project.category}
                    </p>

                    <p className="project-description">
                      {project.description}
                    </p>

                    {/* TECHNOLOGIES */}

                    <div className="project-technologies">
                      {project.technologies.map((tech) => (
                        <motion.span
                          key={tech}
                          whileHover={{
                            y: -3,
                            color: '#E8B85B',
                            borderColor: 'rgba(201, 154, 69, 0.5)',
                          }}
                          transition={{ duration: 0.2 }}
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>

                    {/* PROJECT ACTIONS */}

                    <div className="project-actions">
                      {project.link ? (
                        <motion.a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-view-link"
                          onClick={(event) => event.stopPropagation()}
                          whileHover={{
                            x: 5,
                            color: '#E8B85B',
                          }}
                          whileTap={{ scale: 0.97 }}
                          transition={{ duration: 0.2 }}
                        >
                          Visit Website
                          <ExternalLink size={16} />
                        </motion.a>
                      ) : (
                        <span className="project-ongoing-text">
                          Currently in Development
                        </span>
                      )}

                      <span className="project-number">
                        {project.number}
                      </span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* EMPTY FILTER MESSAGE */}

          {filteredProjects.length === 0 && (
            <motion.div
              className="projects-empty"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
            >
              <h3>No Backend Projects Yet</h3>
              <p>
                Backend-focused projects will be added here soon.
              </p>
            </motion.div>
          )}

          {/* VIEW ALL PROJECTS */}

          {filteredProjects.length > 4 && (
            <motion.div
              className="projects-view-all"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5 }}
            >
              <motion.button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                whileHover={{
                  y: -3,
                  boxShadow: '0 8px 25px rgba(201, 154, 69, 0.15)',
                }}
                whileTap={{ scale: 0.96 }}
                transition={{ duration: 0.2 }}
              >
                {showAll ? 'Show Less' : 'View All Projects'}

                <motion.span
                  animate={{ rotate: showAll ? 45 : 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <ArrowUpRight size={18} />
                </motion.span>
              </motion.button>
            </motion.div>
          )}

          {/* PROJECT CTA */}

          <motion.div
            className="projects-cta"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
          >
            <span>HAVE A PROJECT IN MIND?</span>

            <h3>
              Let's build something
              <span> amazing together.</span>
            </h3>

            <motion.a
              href="#contact"
              whileHover={{
                y: -4,
                boxShadow: '0 8px 25px rgba(201, 154, 69, 0.2)',
              }}
              whileTap={{ scale: 0.96 }}
              transition={{ duration: 0.2 }}
            >
              Let's Connect <ArrowUpRight size={18} />
            </motion.a>
          </motion.div>

        </div>
      </section>
    </MotionConfig>
  );
};

export default Projects;
