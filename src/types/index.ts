export interface Project {
  id: string;
  title: string;
  type: string;
  technologies: string[];
  description: string;
  highlights: string[];
  image: string;
  category: 'ai' | 'fullstack' | 'frontend' | 'enterprise';
}

export interface ExperienceItem {
  company: string;
  role: string;
  duration: string;
  responsibilities: string[];
}

export interface Skill {
  name: string;
  category: string;
  level: number;
  icon?: string;
}

export interface Service {
  title: string;
  description: string;
  icon: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface PortfolioData {
  name: string;
  title: string;
  shortTitle: string;
  location: string;
  email: string;
  phone: string;
  expYears: string;
  summary: string;
  about: string;
  roles: string[];
  metrics: { label: string; value: string }[];
  social: SocialLink[];
  projects: Project[];
  experienceList: ExperienceItem[];
  skills: Skill[];
  services: Service[];
}
