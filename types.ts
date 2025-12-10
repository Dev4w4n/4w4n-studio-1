export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  link?: string;
  showLink?: boolean;
  image?: string;
  featured?: boolean;
}

export interface Skill {
  name: string;
  icon: string; // Lucide icon name or simple string identifier
  level: 'Expert' | 'Advanced' | 'Intermediate';
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum SectionId {
  HERO = 'hero',
  ABOUT = 'about',
  PROJECTS = 'projects',
  CONTACT = 'contact',
}