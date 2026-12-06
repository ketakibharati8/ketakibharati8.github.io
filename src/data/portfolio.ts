export const personalInfo = {
  name: 'Ketaki Bharati',
  title: 'Software Development Engineer - 1',
  tagline: 'Backend systems for payments, authentication, and the moments they need to work.',
  email: 'work.ketakibharati@gmail.com',
  bio: 'Backend Software Engineer working on payment authentication, Kafka processing, and production automation at PayU.',
  phone: '+91-8888574391',
  location: 'Bengaluru, India',
  socials: {
    github: 'https://github.com/ketakibharati8',
    linkedin: 'https://www.linkedin.com/in/ketakibharati/',
    gfg: '',
    leetcode: '',
    email: 'mailto:work.ketakibharati@gmail.com',
  },
  resumePdfUrl: '',
};

export const experience = [
  {
    id: 1,
    company: 'PayU',
    position: 'Software Development Engineer - 1',
    duration: 'June 2026 — Present',
    description: 'Building and operating the ACS 3DS Authentication platform for payment flows.',
    highlights: [
      'Re-architected Kafka processing for 32+ topics, reducing processing incidents by about 35% and manual maintenance by about 40%.',
      'Delivered Card Expiry Phase 2 on schedule with 100% of planned scope migrated and zero production rollback.',
      'Contributed to ICICI Grid-Based 3DS Authentication across five microservices, improving step-up success by about 12% and reducing OTP dependency by about 18%.',
      'Modernized seven production APIs with OAuth client credentials and hybrid envelope encryption.',
      'Automated transaction reporting, improving reconciliation accuracy by about 25%.',
      'Expanded integration and unit test coverage by about 25%.',
    ],
    skills: ['Java', 'Spring Boot', 'Kafka', 'Vert.x', 'Microservices'],
  },
  {
    id: 2,
    company: 'PayU',
    position: 'Engineering Intern',
    duration: 'June 2025 — May 2026',
    description: 'Worked on ACS payment infrastructure, bank integrations, and operations reporting.',
    highlights: [
      'Implemented configurable primary and secondary database failover with synchronization monitoring.',
      'Built configurable CSV uploads for issuer card and customer data with row-level validation.',
      'Delivered EMI, I-View, and SI-Hub reports and notifications.',
    ],
    skills: ['Java', 'Spring Boot', 'MySQL', 'Jenkins', 'Git'],
  },
];

export const education = [
  {
    id: 1,
    institution: 'Vishwakarma Institute of Information Technology',
    field: 'B.Tech — Electronics and Telecommunication Engineering',
    year: '2021 — 2025',
    details: 'CGPA: 8.93',
  },
];

export const certifications: string[] = [];

export const skills = [
  { name: 'Java', category: 'Languages' },
  { name: 'Python', category: 'Languages' },
  { name: 'SQL', category: 'Languages' },
  { name: 'JavaScript', category: 'Languages' },
  { name: 'Spring Boot', category: 'Frameworks' },
  { name: 'Vert.x', category: 'Frameworks' },
  { name: 'Kafka', category: 'Platforms' },
  { name: 'JUnit', category: 'Testing' },
  { name: 'MySQL', category: 'Databases' },
  { name: 'Redis', category: 'Databases' },
  { name: 'MongoDB', category: 'Databases' },
  { name: 'Jenkins', category: 'Tools' },
  { name: 'SonarQube', category: 'Tools' },
  { name: 'Postman', category: 'Tools' },
  { name: 'Grafana', category: 'Tools' },
  { name: 'JIRA', category: 'Tools' },
];

export const projects = [
  {
    id: 1,
    title: 'Map My Ganapati',
    tagline: 'A neighborhood guide to 150+ Ganpati pandals',
    description: 'A city-scale festival navigation app with precise locations, aarti timings, and photos to help devotees plan their visits.',
    technologies: ['Next.js', 'Firebase', 'Leaflet.js', 'OpenStreetMap'],
    category: 'Community',
    tags: ['maps', 'community', 'navigation'],
    liveUrl: 'https://mapmyganpati.vercel.app/',
    repoUrl: '',
    imageUrl: '/projects/map-my-ganapati.png',
    highlights: [
      'Lists 150+ pandals with locations, aarti timings, and photos.',
      'Supported 5,000+ concurrent users during peak festival hours with 99.9% uptime.',
    ],
    metrics: { uptime: '99.9%', concurrentUsers: '5,000+' },
    architecture: {
      frontend: 'Next.js',
      mapping: 'Leaflet.js with OpenStreetMap',
      backend: 'Firebase',
    },
  },
];

export const achievements = [
  'Processed Kafka events across 32+ topics with a conflict-driven framework and dead-letter routing.',
  'Migrated 100% of planned Card Expiry Phase 2 scope with zero production rollback.',
  'Improved ICICI Grid-Based 3DS step-up authentication success by about 12%.',
  'Modernized seven production banking APIs with OAuth and envelope encryption.',
  'Supported 5,000+ concurrent users on Map My Ganapati during peak festival hours.',
];

export const languages = ['English', 'Hindi', 'Marathi'];
