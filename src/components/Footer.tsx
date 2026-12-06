import { Github, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { personalInfo } from '../data/portfolio';

export const Footer = () => (
  <footer className="site-footer">
    <div className="site-footer-inner">
      <Link to="/" className="footer-name">Ketaki Bharati <span>·</span></Link>
      <p>Software Development Engineer - 1 · Bengaluru, India</p>
      <div className="footer-links">
        <a href={personalInfo.socials.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer"><Linkedin size={17} /></a>
        <a href={personalInfo.socials.github} aria-label="GitHub" target="_blank" rel="noreferrer"><Github size={17} /></a>
        <a href={personalInfo.socials.email} aria-label="Email"><Mail size={17} /></a>
      </div>
      <small>© {new Date().getFullYear()} Ketaki Bharati</small>
    </div>
  </footer>
);
