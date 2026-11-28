export interface ArchitectureStep {
  label: string;
  subsystem?: string;
  description?: string;
  tech?: string;
}

export interface FlagshipCaseStudy {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  problem: string;
  solution: string;
  business_impact: string[];
  tech_stack: string[];
  live_url?: string;
  embeddable?: boolean;
  github_url?: string;
  video_url?: string;
  image_url: string;
  architecture_flow: ArchitectureStep[];
  architecture_summary: string;
}

export interface Project {
  id: string;
  title: string;
  short_description: string;
  long_description?: string;
  problem_solved?: string; // What problem does this project solve?
  technical_highlights?: string[]; // Key technical achievements and approaches
  business_impact?: string[]; // Business benefits and outcomes
  tech_stack: string[];
  thumbnail_url: string;
  gallery_images?: string[]; // For projects with multiple screenshots (e.g., Power BI dashboarData science)
  live_url?: string;
  embeddable?: boolean;
  github_url?: string;
  notebook_url?: string;
  presentation_url?: string;
  video_url?: string;
  type: ('data analysis' | 'Data science' | 'software Engineer' | 'powerbi' | 'AI Developer' | 'Generative Ai' | 'RAG') | ('data analysis' | 'Data science' | 'software Engineer' | 'powerbi' | 'AI Developer' | 'Generative Ai' | 'RAG')[];
  year: string;
  featured: boolean;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string[];
  type: 'work' | 'internship';
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  details: string;
}

export interface Certificate {
  id: string;
  name: string;
  issuer: string;
  date: string;
  url?: string;
  image?: string;
  description?: string;
  skills?: string[];
  company_link?: string;
}

export interface SkillCategory {
  name: string;
  skills: { name: string; level: number }[];
}