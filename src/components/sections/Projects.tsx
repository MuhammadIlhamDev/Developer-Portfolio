import React, { useRef } from 'react';
import { PROJECTS } from '../../data/projects';
import ProjectCard from '../features/ProjectCard';
import { useTranslation } from '../../hooks/useTranslation';
import { useOnScreen } from '../../hooks/useOnScreen';

interface ProjectsProps {
  onNavigate: (page: string) => void;
}

const Projects: React.FC<ProjectsProps> = ({ onNavigate }) => {
  const t = useTranslation();
  const ref = useRef<HTMLElement>(null);
  const isVisible = useOnScreen(ref);

  return (
    <section id="projects" className="py-24" ref={ref}>
      <div className={`${isVisible ? 'animated' : ''}`}>
        <h2 className="text-3xl font-bold text-center mb-12 text-slate-100">
          <span className="text-cyan-400 font-mono text-2xl">03.</span> {t('projectsTitle')}
        </h2>
      </div>
      <div className="space-y-16">
        {PROJECTS.slice(0, 3).map((project, index) => (
          <ProjectCard key={project.liveUrl} project={project} index={index} onNavigate={onNavigate} />
        ))}
      </div>
       <div className="text-center mt-16">
          <button
            onClick={() => onNavigate('works')}
            className="px-8 py-3 border border-cyan-400 text-cyan-400 rounded-md hover:bg-cyan-400/10 transition-all duration-300 text-lg"
          >
            {t('projectsViewAll')}
          </button>
        </div>
    </section>
  );
};

export default Projects;
