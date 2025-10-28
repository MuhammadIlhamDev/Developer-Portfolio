import React, { useRef } from 'react';
import { Project } from '../../types';
import { useTranslation } from '../../hooks/useTranslation';
import { useOnScreen } from '../../hooks/useOnScreen';

interface ProjectCardProps {
  project: Project;
  index: number;
  onNavigate: (page: string) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, onNavigate }) => {
  const t = useTranslation();
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useOnScreen(ref);

  const isReversed = index % 2 !== 0;

  const handleNavigate = (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(project.liveUrl);
  };

  return (
    <div ref={ref} className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${isVisible ? 'animated' : ''}`}>
      {/* Project Image */}
      <div className={`relative group col-span-1 lg:col-span-7 ${isReversed ? 'lg:order-last' : ''}`}>
        <button onClick={handleNavigate} className="w-full h-full block">
          <div className="absolute inset-0 bg-slate-800 rounded-lg z-0 transform transition-transform duration-500 group-hover:translate-x-2 group-hover:translate-y-2 border-2 border-cyan-400/50"></div>
          <img
            src={project.image}
            alt={t(project.titleKey)}
            loading="lazy"
            className="relative z-10 w-full h-auto object-cover rounded-lg shadow-2xl transition-all duration-300"
          />
          <div className="absolute inset-0 z-20 bg-cyan-400/40 mix-blend-multiply rounded-lg group-hover:bg-transparent transition-all duration-300">
          </div>
        </button>
      </div>

      {/* Project Info */}
      <div className={`col-span-1 lg:col-span-5 z-10 ${isReversed ? 'lg:text-left' : 'lg:text-right'}`}>
        <p className="text-cyan-400 font-mono mb-2">{t('projectFeatured')}</p>
        <h3 className="text-2xl font-bold text-slate-100 mb-4 hover:text-cyan-300 transition-colors">
            <button onClick={handleNavigate}>{t(project.titleKey)}</button>
        </h3>
        <div className="bg-slate-800 p-6 rounded-md shadow-lg mb-4">
          <p className={`text-slate-400 text-left`}>{t(project.descriptionKey)}</p>
        </div>
        <ul className={`flex flex-wrap gap-x-4 gap-y-2 font-mono text-slate-400 text-sm mb-6 ${isReversed ? 'justify-start' : 'justify-end'}`}>
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <div className={`flex items-center gap-4 ${isReversed ? 'justify-start' : 'justify-end'}`}>
          <button onClick={handleNavigate} aria-label="Live Demo" className="text-slate-400 hover:text-cyan-400 transition-colors text-2xl">
            <i className="fas fa-external-link-alt"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;