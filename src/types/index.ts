import type React from 'react';
import { TranslationKey } from '../data/translations';

export interface Skill {
  name: string;
  icon: React.ReactNode;
}

export interface Project {
  titleKey: TranslationKey;
  descriptionKey: TranslationKey;
  image: string;
  tags: string[];
  liveUrl: string;
}