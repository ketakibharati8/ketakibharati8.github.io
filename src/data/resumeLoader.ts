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

const resumeData: Resume = {
  personal: {
    name: 'Ketaki Bharati',
    role: 'Software Development Engineer - 1',
    phone: '+91-8888574391',
    email: 'work.ketakibharati@gmail.com',
    location: 'Bengaluru, Karnataka, India',
    short_bio:
      'I build backend microservices and automation for fintech. At PayU, I use Java, Spring Boot, and Kafka to support high-volume transactions and improve bank onboarding.',
  },
  education: [
    {
      institution: 'Vishwakarma Institute of Information Technology',
      location: 'Pune, Maharashtra, India',
      degree: 'B.Tech — Electronics and Telecommunication Engineering',
      dates: '2021 — 2025',
      cgpa: '8.93',
    },
  ],
  work_experience: [
    {
      title: 'Software Development Engineer - 1',
      company: 'PayU',
      location: 'Bengaluru, Karnataka, India',
      dates: 'June 2026 — Present',
      highlights: [
        'Progressed from feature development and test automation as an intern to owning production changes on the ACS 3DS Authentication platform.',
        'Re-architected Kafka consumption across 32+ topics with conflict-driven processing, DLQ routing, and three-tier exception handling; reduced processing incidents by about 35% and manual maintenance by about 40%.',
        'Delivered Card Expiry Phase 2 on schedule, migrating 100% of planned scope with zero production rollback.',
        'Contributed to Grid-Based 3DS Authentication for ICICI across five microservices, improving step-up success by about 12% and reducing OTP dependency by about 18%.',
        'Modernized seven production banking APIs with OAuth client credentials and hybrid envelope encryption for ICICI integrations.',
        'Automated reporting for EMI, ShortCode, I-View, and SI-Hub with scheduled bank-specific feeds and failure notifications, improving reconciliation accuracy by about 25%.',
        'Expanded Karate integration suites and unit tests, increasing code coverage by about 25% and reducing regression defects.',
        'Resolved critical production and UAT issues across 3DS Authentication and Customer Data Services, improving transaction stability and speeding up bank onboarding.',
      ],
    },
    {
      title: 'Engineering Intern',
      company: 'PayU',
      location: 'Bengaluru, Karnataka, India',
      dates: 'Prior role',
      highlights: [
        'Developed features and automated tests for the ACS 3DS Authentication platform.',
      ],
    },
  ],
  projects: [
    {
      name: 'Map My Ganapati',
      type: 'Community project',
      live_url: 'https://mapmyganpati.vercel.app/',
      summary:
        'A city-scale festival guide that helps devotees find 150+ Ganpati pandals, with locations, aarti timings, and photos.',
      technical_details: [
        'Built with Next.js, Firebase, and Leaflet.js with OpenStreetMap.',
        'Recorded 99.9% uptime and supported 5,000+ concurrent users during peak festival hours.',
      ],
      technologies: ['Next.js', 'Firebase', 'Leaflet.js', 'OpenStreetMap'],
    },
  ],
  technical_skills: {
    languages: ['Java', 'Python', 'SQL', 'JavaScript'],
    tools: ['Spring Boot', 'Vert.x', 'Kafka', 'JUnit', 'Git', 'Jenkins', 'SonarQube', 'Postman', 'Grafana', 'JIRA'],
    databases: ['MySQL', 'Redis', 'MongoDB'],
    cloud: [],
    concepts: ['Microservices', 'Distributed systems', 'Integration testing', 'Automation'],
  },
  achievements: [
    { title: 'PayU Extra Mile Award', dates: 'January 2026' },
    {
      title: 'Vice President, NSS VIIT',
      dates: '2023–2024',
      description: 'Built and deployed the NSS Platform, engaging 3,500+ users and increasing blood donation participation by 25%.',
      url: 'https://nss-platform.onrender.com/',
    },
  ],
  certifications: [],
  extracurriculars: [],
  links: {
    linkedin: 'https://www.linkedin.com/in/ketakibharati/',
    github: 'https://github.com/ketakibharati8',
    resume_drive: '',
    mapmyganpati: 'https://mapmyganpati.vercel.app/',
  },
};

export const getResume = (): Resume => resumeData;
