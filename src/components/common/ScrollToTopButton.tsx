import React, { useState, useEffect } from 'react';
import { useTranslation } from '../../hooks/useTranslation';

const ScrollToTopButton: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const t = useTranslation();

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);

    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <button
      onClick={scrollToTop}
      aria-label={t('scrollToTop')}
      className={`fixed bottom-6 right-6 bg-cyan-400/80 text-slate-900 rounded-full shadow-lg transition-opacity duration-300 hover:bg-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-300 text-2xl w-12 h-12 flex items-center justify-center ${
        isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
    >
      <i className="fas fa-arrow-up" />
    </button>
  );
};

export default ScrollToTopButton;
