import React, { useRef } from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import { useOnScreen } from '../../hooks/useOnScreen';
import { Page } from '../../pages/App';

interface ContactProps {
  onNavigate: (page: Page) => void;
}

const Contact: React.FC<ContactProps> = ({ onNavigate }) => {
  const t = useTranslation();
  const ref = useRef<HTMLElement>(null);
  const isVisible = useOnScreen(ref);
  
  return (
    <section id="contact" className="py-24 text-center" ref={ref}>
      <div className={`${isVisible ? 'animated' : ''}`}>
        <h2 className="text-3xl font-bold text-center mb-4 text-slate-100">
          <span className="text-cyan-400 font-mono text-2xl">04.</span> {t('contactWhatsNext')}
        </h2>
        <h3 className="text-5xl font-bold text-slate-200 mb-4">{t('contactGetInTouch')}</h3>
        <p className="max-w-xl mx-auto text-slate-400 mb-8">
          {t('contactMessage')}
        </p>
        <button
          onClick={() => onNavigate('contact-form')}
          className="inline-block px-10 py-4 border border-cyan-400 text-cyan-400 rounded-md hover:bg-cyan-400/10 transition-all duration-300 text-lg"
        >
          {t('contactButton')}
        </button>
      </div>
    </section>
  );
};

export default Contact;
