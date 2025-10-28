import React from 'react';
import { Project, Skill } from './types';

export const CORE_SKILLS: Skill[] = [
  { name: 'JavaScript', icon: <i className="fab fa-js-square text-3xl"></i> },
  { name: 'TypeScript', icon: <i className="fas fa-code text-3xl"></i> },
  { name: 'React.js', icon: <i className="fab fa-react text-3xl"></i> },
  { name: 'Next.js', icon: <i className="fas fa-bolt text-3xl"></i> },
  { name: 'HTML5', icon: <i className="fab fa-html5 text-3xl"></i> },
  { name: 'CSS', icon: <i className="fab fa-css3-alt text-3xl"></i> },
  { name: 'Tailwind CSS', icon: <i className="fas fa-wind text-3xl"></i> },
];

export const SUGGESTED_SKILLS: Skill[] = [
  { name: 'Node.js', icon: <i className="fab fa-node-js text-3xl"></i> },
  { name: 'Git & Github', icon: <i className="fab fa-github text-3xl"></i> },
  { name: 'REST APIs', icon: <i className="fas fa-server text-3xl"></i> },
];

export const PROJECTS: Project[] = [
  {
    titleKey: 'todoTitle',
    descriptionKey: 'todoDescription',
    image: 'https://picsum.photos/seed/todolist/800/600',
    tags: ['Vanilla JS', 'Tailwind CSS', 'Local Storage'],
    liveUrl: 'todo-app',
    repoUrl: '#',
  },
  {
    titleKey: 'weatherTitle',
    descriptionKey: 'weatherDescription',
    image: 'https://picsum.photos/seed/weatherapp/800/600',
    tags: ['React', 'TypeScript', 'Fetch API', 'Tailwind CSS'],
    liveUrl: 'weather-app',
    repoUrl: '#',
  },
  {
    titleKey: 'ecommerceTitle',
    descriptionKey: 'ecommerceDescription',
    image: 'https://picsum.photos/seed/ecommerce/800/600',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'UI/UX'],
    liveUrl: 'ecommerce-app',
    repoUrl: '#',
  }
];