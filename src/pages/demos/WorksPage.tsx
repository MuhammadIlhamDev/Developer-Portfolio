import React from 'react';
import { PROJECTS } from '../../data/projects';
import ProjectGridCard from '../../components/features/ProjectGridCard';
import { useTranslation } from '../../hooks/useTranslation';
import { Page } from '../App';

interface WorksPageProps {
  onBack: () => void;
  onNavigate: (page: Page) => void;
}

const WorksPage: React.FC<WorksPageProps> = ({ onBack, onNavigate }) => {
  const t = useTranslation();

  return (
    <div className="container mx-auto px-6 md:px-12 lg:px-20 py-20 min-h-screen flex flex-col">
      <header className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-100">{t('worksPageTitle')}</h1>
        <p className="mt-4 text-lg text-slate-400">{t('worksPageSubtitle')}</p>
      </header>

      <main className="flex-grow">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project) => (
            <ProjectGridCard key={project.titleKey} project={project} onNavigate={(page) => onNavigate(page as Page)} />
          ))}
        </div>
      </main>

      <footer className="text-center mt-20">
        <button onClick={onBack} className="hover:text-cyan-400 text-slate-400">&larr; {t('backToPortfolio')}</button>
      </footer>
    </div>
  );
};

export default WorksPage;
