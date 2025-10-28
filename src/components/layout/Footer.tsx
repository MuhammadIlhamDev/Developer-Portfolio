import React from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import SocialLinks from '../common/SocialLinks';

const Footer: React.FC = () => {
  const t = useTranslation();
  return (
    <footer className="py-6 text-center text-slate-400">
      <div className="container mx-auto">
        <div className="flex justify-center mb-4">
          <SocialLinks />
        </div>
        <p>{t('footerBuiltBy')}</p>
        <p>&copy; {new Date().getFullYear()}. {t('footerRights')}</p>
      </div>
    </footer>
  );
};

export default Footer;