
import React, { useEffect, useState } from 'react';
import './Loader.css';

const Loader = ({ onComplete }) => {
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );

    let exitTimer;
    let completeTimer;

    if (mediaQuery.matches) {
      completeTimer = setTimeout(() => {
        onComplete();
      }, 500);
    } else {
      exitTimer = setTimeout(() => {
        setIsExiting(true);
      }, 2200);

      completeTimer = setTimeout(() => {
        onComplete();
      }, 2800);
    }

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div className={`welcome-loader ${isExiting ? 'loader-exiting' : ''}`}>

      <div className="loader-background-glow"></div>
      <div className="loader-background-ring"></div>

      <div className="loader-content">

        {/* Animated Logo */}
        <div className="loader-logo-wrapper">

          <div className="loader-orbit orbit-one"></div>
          <div className="loader-orbit orbit-two"></div>
          <div className="loader-orbit orbit-three"></div>

          <div className="loader-logo">
            N
          </div>

          <span className="loader-particle particle-one"></span>
          <span className="loader-particle particle-two"></span>
          <span className="loader-particle particle-three"></span>
          <span className="loader-particle particle-four"></span>

        </div>

        {/* Intro Text */}
        <div className="loader-text">
          <h1>
            NEMESH <span>SAHU</span>
          </h1>

          <p>FULL STACK WEB DEVELOPER</p>
        </div>

        {/* Loading Progress */}
        <div className="loader-progress-wrapper">

          <div className="loader-progress">
            <div className="loader-progress-bar"></div>
          </div>

          <span className="loader-loading-text">
            INITIALIZING EXPERIENCE
          </span>

        </div>

      </div>

      {/* Bottom Text */}
      <div className="loader-bottom-text">
        CRAFTED WITH PASSION <span>✦</span>
      </div>

    </div>
  );
};

export default Loader;
