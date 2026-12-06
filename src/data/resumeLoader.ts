import resumeData from '../../resume.json';

export interface Education {
  institution: string;
  location: string;
  degree: string;
  dates: string;
  cgpa: string;
}

export interface WorkExperience {
  title: string;
  company: string;
  location: string;
  dates: string;
  highlights: string[];
}

export interface Project {
  name: string;
  type: string;
  live_url?: string;
  repo_url?: string;
  summary: string;
  technical_details: string[];
  technologies: string[];
}

export interface TechnicalSkills {
  languages: string[];
  frameworks: string[];
  tools: string[];
  databases: string[];
  cloud: string[];
  concepts: string[];
}

export interface Resume {
  personal: {
    name: string;
    role: string;
    phone: string;
    email: string;
    location: string;
    short_bio: string;
  };
  education: Education[];
  work_experience: WorkExperience[];
  projects: Project[];
  technical_skills: TechnicalSkills;
  achievements: { title: string; dates: string; description?: string; url?: string }[];
  certifications: string[];
  extracurriculars: string[];
  links: Record<string, string>;
}

export const getResume = (): Resume => resumeData;
