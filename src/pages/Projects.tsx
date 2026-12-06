import { ArrowUpRight } from 'lucide-react';
import { getResume } from '../data/resumeLoader';

const Projects = () => {
  const projects = getResume().projects;
  return (
    <div className="projects-page">
      <header className="projects-header"><p className="eyebrow">Selected work</p><h1>Useful things,<br />built with care.</h1><p>A small selection of projects shaped by real users and real constraints.</p></header>
      <div className="projects-list">{projects.map((project, index) => <article className="projects-entry" key={project.name}>
        <div className="projects-visual" aria-hidden="true"><div className="map-grid" /><span className="map-label label-one">PUNE</span><span className="map-label label-two">{project.type}</span><span className="map-pin"><span /></span><span className="map-route" /></div>
        <div className="projects-copy"><p className="eyebrow">{String(index + 1).padStart(2, '0')} — {project.type}</p><h2>{project.name}</h2><p>{project.summary}</p>
          <ul>{project.technical_details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
          <div className="project-tags">{project.technologies.map((tag) => <span key={tag}>{tag}</span>)}</div>
          <a className="text-link" href={project.live_url} target="_blank" rel="noreferrer">Visit the project <ArrowUpRight size={16} /></a>
        </div>
      </article>)}</div>
    </div>
  );
};

export default Projects;
