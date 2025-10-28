import React, { useRef } from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import { useOnScreen } from '../../hooks/useOnScreen';

const About: React.FC = () => {
  const t = useTranslation();
  const ref = useRef<HTMLElement>(null);
  const isVisible = useOnScreen(ref);

  return (
    <section id="about" className="py-24" ref={ref}>
       <div className={`${isVisible ? 'animated' : ''}`}>
        <h2 className="text-3xl font-bold text-center mb-12 text-slate-100">
          <span className="text-cyan-400 font-mono text-2xl">01.</span> {t('aboutTitle')}
        </h2>
        <div className="grid md:grid-cols-5 gap-10 items-center">
          <div className="md:col-span-3 text-lg text-slate-400 space-y-4">
            <p>{t('aboutParagraph1')}</p>
            <p>{t('aboutParagraph2')}</p>
            <p>{t('aboutParagraph3')}</p>
          </div>
          <div className="md:col-span-2 flex justify-center">
            <div className="w-64 h-64 rounded-lg bg-slate-800 relative group overflow-hidden border-2 border-cyan-400">
              <img 
                src="/public/images/profile/profile.jpg" 
                alt="Muhammad Ilham" 
                loading="lazy"
                className="absolute w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-cyan-400/30 group-hover:bg-transparent transition-all duration-500"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;