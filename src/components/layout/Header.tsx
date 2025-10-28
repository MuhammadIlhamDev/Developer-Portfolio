import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { useTranslation } from '../../hooks/useTranslation';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { language, toggleLanguage } = useLanguage();
  const t = useTranslation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isMenuOpen]);

  const navLinks = [
    { label: t('navAbout'), id: 'about' },
    { label: t('navSkills'), id: 'skills' },
    { label: t('navProjects'), id: 'projects' },
    { label: t('navContact'), id: 'contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    } else if (targetId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <>
      <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-900/80 backdrop-blur-sm shadow-lg' : 'bg-transparent'}`}>
        <div className="container mx-auto flex items-center justify-between p-4">
          <a 
            href="#home" 
            onClick={(e) => handleNavClick(e, 'home')}
            className="text-2xl font-bold text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            Ilham.dev
          </a>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <nav className="flex space-x-6">
              {navLinks.map((link) => (
                <a 
                  key={link.id} 
                  href={`#${link.id}`} 
                  onClick={(e) => handleNavClick(e, link.id)}
                  className="text-lg text-slate-300 hover:text-cyan-400 transition-colors duration-300"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="h-6 w-px bg-slate-700"></div>
            <div className="flex items-center space-x-4">
              <button
                onClick={toggleLanguage}
                className="px-3 py-1 border border-slate-600 rounded-md text-sm text-slate-300 hover:bg-slate-800"
                aria-label="Toggle language"
              >
                {language === 'en' ? 'ID' : 'EN'}
              </button>
            </div>
          </div>
          
          {/* Mobile Hamburger Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)} 
              className="text-slate-300 z-50 relative text-2xl w-6 h-6 flex items-center justify-center" 
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMenuOpen ? <i className="fas fa-times"></i> : <i className="fas fa-bars"></i>}
            </button>
          </div>
        </div>
      </header>
      
      {/* Mobile Menu - Full Screen Overlay */}
      <div
        className={`md:hidden fixed inset-0 z-40 bg-slate-900/90 backdrop-blur-sm transition-opacity duration-300 ease-in-out ${
          isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full">
          <nav>
            <ul className="flex flex-col space-y-8 text-center">
              {navLinks.map((link, index) => (
                <li
                  key={link.id}
                  className={`transform transition-all duration-300 ease-in-out ${
                    isMenuOpen
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 -translate-y-4'
                  }`}
                  style={{ transitionDelay: `${150 + index * 75}ms` }}
                >
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => handleNavClick(e, link.id)}
                    className="text-4xl font-semibold text-slate-200 hover:text-cyan-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div
            className={`absolute bottom-16 transform transition-opacity duration-300 ${
              isMenuOpen ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ transitionDelay: `${150 + navLinks.length * 75}ms` }}
          >
            <button
              onClick={toggleLanguage}
              className="px-6 py-2 border-2 border-slate-600 rounded-md text-slate-300 hover:bg-slate-800 transition-colors text-lg"
              aria-label="Toggle language"
            >
              {language === 'en' ? 'ID' : 'EN'}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
