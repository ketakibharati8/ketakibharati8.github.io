import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getResume } from '../data/resumeLoader';

const Journey = () => {
  const resume = getResume();
  return (
    <div className="journey-page">
      <header className="journey-header">
        <p className="eyebrow">Experience</p>
        <h1>From engineering foundations<br />to payment systems in production.</h1>
        <p>My work has moved from learning the fundamentals to improving authentication and reliability in live payment flows.</p>
      </header>
      <div className="journey-timeline">
        <article className="journey-entry">
          <div className="journey-date">2021 — 2025</div>
          <div className="journey-detail">
            <h2>Vishwakarma Institute of Information Technology</h2>
            <p className="journey-subtitle">B.Tech · Electronics and Telecommunication Engineering · CGPA 8.93</p>
            <p>Built a foundation in engineering and software development before moving into backend systems and fintech.</p>
          </div>
        </article>
        {resume.work_experience.slice().reverse().map((job) => (
          <article className="journey-entry" key={job.title}>
            <div className="journey-date">{job.dates}</div>
            <div className="journey-detail">
              <h2>{job.title} <span>at {job.company}</span></h2>
              <p className="journey-subtitle">{job.location}</p>
              <ul>{job.highlights.slice(0, job.title.includes('Intern') ? 3 : 5).map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          </article>
        ))}
      </div>
      <div className="journey-footer"><p>Want a closer look at the work?</p><Link className="text-link" to="/projects">Explore the project <ArrowRight size={16} /></Link></div>
    </div>
  );
};

export default Journey;
