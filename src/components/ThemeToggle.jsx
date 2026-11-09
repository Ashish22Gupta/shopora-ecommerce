import { useRef } from 'react';
import { useTheme } from '../context/ThemeContext';
import { gsap } from 'gsap';
import Icon from './Icon';

const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme();
  const iconRef = useRef(null);

  const handleToggle = () => {
    gsap.to(iconRef.current, {
      rotation: 180,
      scale: 0.5,
      opacity: 0,
      duration: 0.2,
      onComplete: () => {
        toggleTheme();
        gsap.to(iconRef.current, {
          rotation: 0,
          scale: 1,
          opacity: 1,
          duration: 0.2,
        });
      },
    });
  };

  return (
    <button
      onClick={handleToggle}
      className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-yellow-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors flex justify-center"
      aria-label="Toggle Dark Mode"
    >
      <span ref={iconRef} className="inline-flex">
        <Icon name={isDark ? 'light_mode' : 'dark_mode'} size={22} filled/>
      </span>
    </button>
  );
};

export default ThemeToggle;