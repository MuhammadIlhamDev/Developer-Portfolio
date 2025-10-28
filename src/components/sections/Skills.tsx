import React, { useRef } from 'react';
import { CORE_SKILLS, SUGGESTED_SKILLS } from '../../data/skills';
import { Skill } from '../../types';
import { useTranslation } from '../../hooks/useTranslation';
import { useOnScreen } from '../../hooks/useOnScreen';

const SkillCard: React.FC<{ skill: Skill }> = ({ skill }) => (
  <div className="bg-slate-800 p-4 rounded-lg flex items-center space-x-4 transition-all duration-300 hover:bg-slate-700 hover:shadow-cyan-400/10 shadow-lg">
    <div className="text-cyan-400">{skill.icon}</div>
    <span className="text-lg text-slate-300">{skill.name}</span>
  </div>
);

const Skills: React.FC = () => {
  const t = useTranslation();
  const ref = useRef<HTMLElement>(null);
  const isVisible = useOnScreen(ref);

  return (
    <section id="skills" className="py-24" ref={ref}>
      <div className={`${isVisible ? 'animated' : ''}`}>
        <h2 className="text-3xl font-bold text-center mb-12 text-slate-100">
          <span className="text-cyan-400 font-mono text-2xl">02.</span> {t('skillsTitle')}
        </h2>
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-semibold text-center text-cyan-300 mb-6">{t('skillsCore')}</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-12">
            {CORE_SKILLS.map((skill) => (
              <SkillCard key={skill.name} skill={skill} />
            ))}
          </div>
          <h3 className="text-2xl font-semibold text-center text-cyan-300 mb-6">{t('skillsTools')}</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {SUGGESTED_SKILLS.map((skill) => (
              <SkillCard key={skill.name} skill={skill} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
