import React, { useEffect, useRef } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  // Download,
  Mail,
  Code2,
} from "lucide-react";
import gsap from "gsap";
import "./Hero.css";

// GitHub Brand Icon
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

// LinkedIn Brand Icon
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

const Hero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-animate",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "all",
        }
      );

      gsap.fromTo(
        ".hero-profile-image",
        { y: 35, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.2,
          delay: 0.2,
          ease: "power3.out",
          clearProps: "all",
        }
      );

      gsap.fromTo(
        ".hero-floating-symbol",
        { opacity: 0, scale: 0.7 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.7,
          stagger: 0.15,
          delay: 0.7,
          ease: "back.out(1.7)",
          clearProps: "opacity,transform",
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section id="home" className="hero-section" ref={heroRef}>
      {/* Background */}
      <div className="hero-background">
        <div className="hero-grid" />
        <div className="hero-background-dots" />

        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />

        <div className="hero-background-code">
          <span>const developer = {"{"}</span>
          <span>&nbsp;&nbsp;name: "Nemesh Sahu",</span>
          <span>&nbsp;&nbsp;role: "Python Developer"</span>
          <span>{"};"}</span>
        </div>
      </div>

      {/* Main Container */}
      <div className="container hero-container">
        {/* LEFT CONTENT */}
        <div className="hero-content">
          <div className="hero-availability hero-animate">
            <span className="availability-dot" />
            <span>AVAILABLE FOR OPPORTUNITIES</span>
          </div>

          <div className="hero-intro">
            <span className="hero-greeting hero-animate">
              HELLO, I'M
            </span>

            <h1 className="hero-name hero-animate">
              <span>Nemesh</span>
              <span className="hero-name-highlight">Sahu</span>
            </h1>

            <h2 className="hero-role hero-animate">
              <span>Python</span> Full Stack Developer
            </h2>

            <p className="hero-description hero-animate">
              I build modern, scalable and user-friendly web applications
              with Python, Django and React. Passionate about creating
              practical solutions through clean code and thoughtful design.
            </p>
          </div>

          {/* Main Buttons */}
          <div className="hero-buttons hero-animate">
            <button
              type="button"
              className="hero-btn hero-btn-primary"
              onClick={() => scrollToSection("about")}
            >
              Get to Know Me
              <ArrowUpRight size={18} />
            </button>

            <a
              href="#projects"
              className="hero-btn hero-btn-outline"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("projects");
              }}
            >
              <Code2 size={18} />
              View Projects
            </a>
          </div>

          {/* Social Links */}
          <div className="hero-social-links hero-animate">
            <a
              href="https://github.com/Nemesh04"
              className="hero-social-item"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit GitHub profile"
              title="GitHub"
            >
              <GithubIcon size={23} />
              <span>GitHub</span>
            </a>

            <a
              href="https://linkedin.com/in/nemesh-sahu-08608a3a5"
              className="hero-social-item"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit LinkedIn profile"
              title="LinkedIn"
            >
              <LinkedinIcon size={23} />
              <span>LinkedIn</span>
            </a>

            <a
              href="mailto:nemeshsahu04@gmail.com"
              className="hero-social-item"
              aria-label="Send an email"
              title="Email"
            >
              <Mail size={23} />
              <span>Email</span>
            </a>
          </div>

          {/* Signature */}
          <div className="hero-signature hero-animate">
            <span>Let's Build Something Amazing Together</span>
          </div>
        </div>

        {/* RIGHT PROFILE VISUAL */}
        <div className="hero-visual">
          <div className="hero-photo-glow" />

          {/* Orbit Rings */}
          <div className="hero-orbit hero-orbit-outer" />
          <div className="hero-orbit hero-orbit-middle" />
          <div className="hero-orbit hero-orbit-inner" />

          <div className="hero-orbit-dot" />

          {/* Code Symbol */}
          <div className="hero-code-symbol">
            {"</>"}
          </div>

          {/* Golden Ground Ring */}
          <div className="hero-ground-ring">
            <div className="hero-ground-ring-glow" />
          </div>

          {/* Profile Image */}
          <div className="hero-profile-image">
            <img
              src="/images/Nemesh_Profile.png"
              alt="Nemesh Sahu - Python Full Stack Developer"
              loading="eager"
              fetchPriority="high"
            />
          </div>

          {/* Floating Technology Symbols */}
          <div className="hero-floating-symbol hero-tag-python">
            <span className="python-logo">Py</span>
          </div>

          <div className="hero-floating-symbol hero-tag-react">
            <Code2 size={27} />
          </div>

          <div className="hero-floating-symbol hero-tag-django">
            <span className="django-logo">dj</span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        type="button"
        className="hero-scroll-indicator"
        onClick={() => scrollToSection("about")}
        aria-label="Scroll to About section"
      >
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown size={17} />
      </button>
    </section>
  );
};

export default Hero;