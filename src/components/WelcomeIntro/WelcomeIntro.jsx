
import { useEffect, useState } from 'react';
import './WelcomeIntro.css';

const WelcomeIntro = ({ onComplete }) => {
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const exitTimer = setTimeout(() => {
      setIsExiting(true);
    }, 1500);

    const completeTimer = setTimeout(() => {
      onComplete();
    }, 2500);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div className={`welcome-intro ${isExiting ? 'welcome-exit' : ''}`}>
      <div className="welcome-content">

        <p>WELCOME TO</p>

        <h1>MY PORTFOLIO</h1>

        <h2>
          <span className="name-first">NEMESH</span>{' '}
          <span className="name-last">SAHU</span>
        </h2>

        <span className="welcome-role">
          PYTHON FULL STACK DEVELOPER
        </span>

      </div>
    </div>
  );
};

export default WelcomeIntro;
