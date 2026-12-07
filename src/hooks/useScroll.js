
import { useEffect, useState } from 'react';

const useScroll = () => {
  const [scrollY, setScrollY] = useState(0);
  const [scrollDirection, setScrollDirection] = useState('up');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let previousScrollY = window.scrollY;
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;

      ticking = true;

      window.requestAnimationFrame(() => {
        const currentScrollY = window.scrollY;

        setScrollY(currentScrollY);
        setIsScrolled(currentScrollY > 30);

        if (currentScrollY > previousScrollY) {
          setScrollDirection('down');
        } else if (currentScrollY < previousScrollY) {
          setScrollDirection('up');
        }

        previousScrollY = currentScrollY;
        ticking = false;
      });
    };

    window.addEventListener('scroll', handleScroll, {
      passive: true
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return {
    scrollY,
    scrollDirection,
    isScrolled
  };
};

export default useScroll;
