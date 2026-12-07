
import React from 'react';
import {
  Monitor,
  Server,
  Code2,
  Rocket,
  Workflow,
  AppWindow,
  ArrowUpRight,
} from 'lucide-react';

import { motion, MotionConfig } from 'motion/react';

import './Services.css';

const services = [
  {
    number: '01',
    icon: <Monitor size={27} />,
    title: 'Frontend Development',
    description:
      'Creating modern, responsive and user-friendly interfaces with React.js, JavaScript, HTML and CSS.',
    tags: ['React.js', 'JavaScript', 'Responsive UI'],
  },
  {
    number: '02',
    icon: <Server size={27} />,
    title: 'Backend Development',
    description:
      'Developing secure and reliable backend functionality using Python, Django and Django REST Framework.',
    tags: ['Python', 'Django', 'DRF'],
  },
  {
    number: '03',
    icon: <Code2 size={27} />,
    title: 'Full Stack Development',
    description:
      'Building complete web applications by connecting frontend interfaces with backend services and databases.',
    tags: ['React.js', 'Python', 'SQLite'],
  },
  {
    number: '04',
    icon: <Workflow size={27} />,
    title: 'API & Payment Integration',
    description:
      'Integrating REST APIs, payment gateways and email services to connect different application features.',
    tags: ['REST APIs', 'Razorpay', 'Email'],
  },
  {
    number: '05',
    icon: <AppWindow size={27} />,
    title: 'Web Applications & Dashboards',
    description:
      'Developing functional web applications and organized dashboards for practical business requirements.',
    tags: ['Web Apps', 'Dashboards', 'CRUD'],
  },
  {
  number: '04',
  icon: <Rocket size={27} />,
  title: 'Deployment & Hosting',
  description:
    'Deploying React applications and making projects publicly accessible through live hosting platforms with production-ready builds.',
  tags: ['Vercel', 'GitHub', 'Live Deployment'],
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

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

const Services = () => {
  return (
    <MotionConfig reducedMotion="user">

      <section
        className="services-section section-padding"
        id="services"
      >
        <div className="container">

          {/* SECTION HEADING */}

          <motion.div
            className="services-heading"
            variants={headingVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.span
              className="section-eyebrow"
              variants={fadeUpVariants}
            >
              WHAT I CAN DO
            </motion.span>

            <motion.h2
              className="section-title"
              variants={fadeUpVariants}
            >
              My <span>Services</span>
            </motion.h2>

            <motion.p variants={fadeUpVariants}>
              Development services focused on building useful,
              responsive and reliable web solutions.
            </motion.p>
          </motion.div>

          {/* SERVICES GRID */}

          <motion.div
            className="services-grid"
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

            {services.map((service) => (
              <motion.article
                className="service-card"
                key={service.number}
                variants={cardVariants}
                whileHover={{
                  y: -8,
                  borderColor: 'rgba(201, 154, 69, 0.6)',
                  boxShadow: '0 16px 40px rgba(201, 154, 69, 0.12)',
                }}
                transition={{
                  duration: 0.25,
                  ease: 'easeOut',
                }}
              >

                <div className="service-card-top">

                  <motion.div
                    className="service-icon"
                    whileHover={{
                      scale: 1.12,
                      rotate: 5,
                    }}
                    transition={{
                      type: 'spring',
                      stiffness: 300,
                      damping: 15,
                    }}
                  >
                    {service.icon}
                  </motion.div>

                  <span className="service-number">
                    {service.number}
                  </span>

                </div>

                <h3>{service.title}</h3>

                <p className="service-description">
                  {service.description}
                </p>

                <div className="service-tags">
                  {service.tags.map((tag) => (
                    <motion.span
                      key={tag}
                      whileHover={{
                        y: -2,
                        borderColor: 'rgba(201, 154, 69, 0.5)',
                        color: '#E8B85B',
                      }}
                      transition={{ duration: 0.2 }}
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>

                <motion.a
                  href="#contact"
                  className="service-link"
                  aria-label={`Contact me about ${service.title}`}
                  whileHover={{
                    x: 5,
                    color: '#E8B85B',
                  }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.2 }}
                >
                  Discuss Your Project
                  <ArrowUpRight size={17} />
                </motion.a>

              </motion.article>
            ))}

          </motion.div>

        </div>
      </section>

    </MotionConfig>
  );
};

export default Services;
