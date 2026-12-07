
import React, { useState } from 'react';

import {
  Mail,
  MapPin,
  Send,
  Check,
} from 'lucide-react';

import {
  motion,
  MotionConfig,
  AnimatePresence,
} from 'motion/react';

import { submitContactForm } from '../../services/contactService';

import './Contact.css';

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

const fadeUpVariants = {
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

const initialFormData = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const Contact = () => {
  const [formData, setFormData] = useState(initialFormData);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [feedback, setFeedback] = useState({
    type: '',
    message: '',
  });

  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setFeedback({
      type: '',
      message: '',
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);

    setFeedback({
      type: '',
      message: '',
    });

    try {
      const response = await submitContactForm(formData);

      if (response.success) {
        setFormData(initialFormData);
        setShowSuccess(true);

        setTimeout(() => {
          setShowSuccess(false);
        }, 2500);
      }

    } catch (error) {
      setFeedback({
        type: 'error',
        message: error.message || 'Unable to send your message. Please try again.',
      });

    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <MotionConfig reducedMotion="user">

      {/* SUCCESS POPUP */}

      <AnimatePresence>
        {showSuccess && (
          <motion.div
            className="contact-success-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="contact-success-modal"
              initial={{ opacity: 0, scale: 0.75, y: 25 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 15 }}
              transition={{
                type: 'spring',
                stiffness: 180,
                damping: 18,
              }}
            >
              <motion.div
                className="contact-success-icon"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  delay: 0.15,
                  type: 'spring',
                  stiffness: 220,
                  damping: 12,
                }}
              >
                <motion.div
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  <Check size={38} strokeWidth={3} />
                </motion.div>
              </motion.div>

              <motion.h3
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                Message Sent!
              </motion.h3>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                Thank you for contacting me.
                I'll get back to you soon!
              </motion.p>

              <motion.span
                className="contact-success-caption"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                Successfully Submitted
              </motion.span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <section
        className="contact-section section-padding"
        id="contact"
      >
        <div className="container">

          {/* SECTION HEADING */}

          <motion.div
            className="contact-heading"
            variants={headingVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.span
              className="section-eyebrow"
              variants={fadeUpVariants}
            >
              GET IN TOUCH
            </motion.span>

            <motion.h2
              className="section-title"
              variants={fadeUpVariants}
            >
              Let's Start a <span>Conversation</span>
            </motion.h2>

            <motion.p variants={fadeUpVariants}>
              Have a project in mind or want to work together?
              Feel free to reach out.
            </motion.p>
          </motion.div>

          {/* CONTACT WRAPPER */}

          <div className="contact-wrapper">

            {/* CONTACT INFORMATION */}

            <motion.div
              className="contact-info"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                ease: 'easeOut',
              }}
            >

              <span className="contact-small-title">
                CONTACT INFORMATION
              </span>

              <h3>
                Let's create something
                <span> extraordinary.</span>
              </h3>

              <p>
                I'm open to discussing new projects, creative ideas and
                opportunities to be part of your vision.
              </p>

              {/* CONTACT DETAILS */}

              <motion.div
                className="contact-details"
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
                viewport={{ once: true }}
              >

                <motion.a
                  href="mailto:nemeshsahu04@gmail.com"
                  variants={fadeUpVariants}
                  whileHover={{ x: 6 }}
                  transition={{ duration: 0.2 }}
                >
                  <motion.span
                    className="contact-icon"
                    whileHover={{ scale: 1.12 }}
                    transition={{
                      type: 'spring',
                      stiffness: 300,
                      damping: 15,
                    }}
                  >
                    <Mail />
                  </motion.span>

                  <span>
                    <small>Email Me</small>
                    <strong>nemeshsahu04@gmail.com</strong>
                  </span>
                </motion.a>

                <motion.div
                  className="contact-detail"
                  variants={fadeUpVariants}
                  whileHover={{ x: 6 }}
                  transition={{ duration: 0.2 }}
                >
                  <motion.span
                    className="contact-icon"
                    whileHover={{ scale: 1.12 }}
                    transition={{
                      type: 'spring',
                      stiffness: 300,
                      damping: 15,
                    }}
                  >
                    <MapPin />
                  </motion.span>

                  <span>
                    <small>Location</small>
                    <strong>Raipur, Chhattisgarh, India</strong>
                  </span>
                </motion.div>

              </motion.div>

              {/* SOCIAL LINKS */}

              <motion.div
                className="contact-socials"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >

                <motion.a
                  href="https://github.com/Nemesh04"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  title="GitHub"
                  whileHover={{ y: -5, scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                >
                  GH
                </motion.a>

                <motion.a
                  href="https://linkedin.com/in/nemesh-sahu-08608a3a5"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                  whileHover={{ y: -5, scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                >
                  in
                </motion.a>

              </motion.div>

            </motion.div>

            {/* CONTACT FORM */}

            <motion.form
              className="contact-form"
              onSubmit={handleSubmit}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                ease: 'easeOut',
                delay: 0.15,
              }}
            >

              <div className="contact-form-heading">
                <h3>Send Me a Message</h3>
                <p>I'll get back to you as soon as possible.</p>
              </div>

              {/* ERROR MESSAGE */}

              {feedback.message && (
                <div
                  role="alert"
                  aria-live="polite"
                  style={{
                    padding: '12px 16px',
                    marginBottom: '18px',
                    borderRadius: '8px',
                    fontSize: '14px',
                    color: '#f87171',
                    backgroundColor: 'rgba(248, 113, 113, 0.08)',
                    border: '1px solid rgba(248, 113, 113, 0.25)',
                  }}
                >
                  {feedback.message}
                </div>
              )}

              <div className="contact-input-row">

                <motion.div
                  className="contact-field"
                  variants={fadeUpVariants}
                >
                  <label htmlFor="contact-name">
                    Your Name
                  </label>

                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    minLength={2}
                    maxLength={100}
                  />
                </motion.div>

                <motion.div
                  className="contact-field"
                  variants={fadeUpVariants}
                >
                  <label htmlFor="contact-email">
                    Email Address
                  </label>

                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </motion.div>

              </div>

              <div className="contact-field">
                <label htmlFor="contact-subject">
                  Subject
                </label>

                <input
                  type="text"
                  id="contact-subject"
                  name="subject"
                  placeholder="What is this about?"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  minLength={3}
                  maxLength={200}
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message">
                  Your Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                  minLength={10}
                />
              </div>

              <motion.button
                type="submit"
                className="contact-submit"
                disabled={isSubmitting}
                whileHover={!isSubmitting ? {
                  y: -4,
                  boxShadow: '0 10px 28px rgba(201, 154, 69, 0.2)',
                  filter: 'brightness(1.1)',
                } : {}}
                whileTap={!isSubmitting ? { scale: 0.97 } : {}}
                transition={{ duration: 0.2 }}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}

                {!isSubmitting && <Send size={18} />}
              </motion.button>

            </motion.form>

          </div>
        </div>
      </section>

    </MotionConfig>
  );
};

export default Contact;
