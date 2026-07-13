import type { LucideIcon } from "lucide-react";

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  icon: LucideIcon;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  brand: string;
  brandParts: { mark: string; core: string };
  roles: string[];
  tagline: string;
  valueProp: string;
  bio: string[];
  email: string;
  location: string;
  availability: string;
  resumeUrl: string;
  url: string;
  socials: SocialLink[];
  nav: NavItem[];
}

export interface Skill {
  name: string;
  level?: number; // 0-100, optional proficiency
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: LucideIcon;
  description: string;
  skills: Skill[];
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  year: string;
  category: string;
  featured: boolean;
  cover: string;
  accent: string; // hex accent for per-project identity
  stack: string[];
  problem: string;
  solution: string;
  architecture?: string;
  challenges?: string[];
  performance?: string[];
  security?: string[];
  scalability?: string;
  results?: string[];
  lessons?: string;
  metrics: ProjectMetric[];
  links: {
    github?: string;
    demo?: string;
  };
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  achievements: string[];
  stack: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  details: string;
  achievements: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  year: string;
}

export interface Service {
  title: string;
  description: string;
  icon: LucideIcon;
  deliverables: string[];
}
