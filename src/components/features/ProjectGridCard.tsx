import React from 'react';
import { Project } from '../../types';
import { useTranslation } from '../../hooks/useTranslation';

interface ProjectGridCardProps {
  project: Project;
  onNavigate: (page: string) => void;
}

const ProjectGridCard: React.FC<ProjectGridCardProps> = ({ project, onNavigate }) => {
  const t = useTranslation();
  const hasLiveDemo = project.liveUrl && project.liveUrl !== '#';

  return (
    <div className="bg-slate-800 rounded-lg shadow-lg overflow-hidden group flex flex-col h-full transition-all duration-300 hover:-translate-y-2 hover:shadow-cyan-400/20">
      <div className="relative">
         <img src={project.image} alt={t(project.titleKey)} className="w-full h-48 object-cover" loading="lazy"/>
         <div className="absolute inset-0 bg-slate-900/40 group-hover:bg-slate-900/20 transition-colors"></div>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-semibold text-slate-100 ">{t(project.titleKey)}</h3>
          <div className="flex items-center space-x-4 text-slate-400">
            {hasLiveDemo && (
              <button onClick={() => onNavigate(project.liveUrl)} aria-label="Live Demo" className="hover:text-cyan-400 transition-colors text-xl">
                <i className="fas fa-external-link-alt"></i>
              </button>
            )}
          </div>
        </div>
        <p className="text-slate-400 text-sm mb-4 flex-grow">{t(project.descriptionKey)}</p>
        <ul className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-cyan-400 text-xs mt-auto">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ProjectGridCard;