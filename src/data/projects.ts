import { Project } from '../types';

export const PROJECTS: Project[] = [
  {
    titleKey: 'todoTitle',
    descriptionKey: 'todoDescription',
    image: '/images/projects/project-1.jpg',
    tags: ['Vanilla JS', 'Tailwind CSS', 'Local Storage'],
    liveUrl: 'todo-app',
  },
  {
    titleKey: 'weatherTitle',
    descriptionKey: 'weatherDescription',
    image: '/images/projects/project-2.jpg',
    tags: ['React', 'TypeScript', 'Fetch API', 'Tailwind CSS'],
    liveUrl: 'weather-app',
  },
  {
    titleKey: 'ecommerceTitle',
    descriptionKey: 'ecommerceDescription',
    image: '/images/projects/project-3.jpg',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'UI/UX'],
    liveUrl: 'ecommerce-app',
  }
];