import React from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import { Page } from '../../pages/App';
import SocialLinks from '../common/SocialLinks';

interface HeroProps {
  onNavigate: (page: Page) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const t = useTranslation();

  return (
    <section id="home" className="min-h-screen flex flex-col justify-center items-start text-left py-20">
      <div className="max-w-3xl">
        <h1 className="text-cyan-400 text-lg md:text-xl mb-3 font-mono" style={{ animationDelay: '100ms' }}>{t('heroGreeting')}</h1>
        <h2 className="text-5xl md:text-7xl font-bold text-slate-100" style={{ animationDelay: '200ms' }}>{t('heroName')}</h2>
        <h3 className="text-4xl md:text-6xl font-bold text-slate-400 mt-2" style={{ animationDelay: '300ms' }}>{t('heroTagline')}</h3>
        <p className="mt-6 text-lg text-slate-400 max-w-xl" style={{ animationDelay: '400ms' }}>
          {t('heroIntro')}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-6" style={{ animationDelay: '500ms' }}>
          <div className="flex space-x-4">
            <button
              onClick={() => onNavigate('works')}
              className="px-8 py-3 border border-cyan-400 text-cyan-400 rounded-md hover:bg-cyan-400/10 transition-all duration-300 text-lg"
            >
              {t('heroViewWork')}
            </button>
            <button
              onClick={() => onNavigate('contact-form')}
              className="px-8 py-3 bg-cyan-400 text-slate-900 font-semibold rounded-md hover:bg-cyan-300 transition-all duration-300 text-lg"
            >
              {t('heroGetInTouch')}
            </button>
          </div>
          <SocialLinks />
        </div>
      </div>
    </section>
  );
};

export default Hero;