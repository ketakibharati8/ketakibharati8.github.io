import { getResume } from './resumeLoader';

const resume = getResume();

export const personalInfo = {
  socials: {
    github: resume.links.github,
    linkedin: resume.links.linkedin,
    email: `mailto:${resume.personal.email}`,
  },
};

export const certifications = resume.certifications;
