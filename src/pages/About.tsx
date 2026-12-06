import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getResume } from '../data/resumeLoader';

const About = () => {
  const resume = getResume();
  const skillGroups: [string, string[]][] = [
    ['Languages', resume.technical_skills.languages],
    ['Frameworks', resume.technical_skills.frameworks],
    ['Tools', resume.technical_skills.tools],
    ['Databases', resume.technical_skills.databases],
  ];

  return (
    <div className="about-page">
      <header className="about-intro">
        <div><p className="eyebrow">A little about me</p><h1>Curious about how<br />systems hold together.</h1>
          <p>{resume.personal.short_bio}</p>
          <a className="text-link" href={`mailto:${resume.personal.email}`}>Say hello <ArrowRight size={16} /></a>
        </div>
        <img src="/ketaki-bharati.jpg" alt="Ketaki Bharati" />
      </header>
      <section className="about-experience">
        <div className="about-section-title"><p className="eyebrow">Experience</p><h2>Where I’ve been<br />building.</h2></div>
        <div className="about-entries">{resume.work_experience.map((job) => <article className="about-entry" key={job.title}>
          <div className="about-entry-meta"><strong>{job.dates}</strong><span>{job.location}</span></div>
          <div><h3>{job.title} <span>· {job.company}</span></h3><ul>{job.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul></div>
        </article>)}</div>
      </section>
      <section className="about-experience" aria-labelledby="achievements-heading">
        <div className="about-section-title">
          <h2 id="achievements-heading">Achievements</h2>
        </div>
        {resume.achievements.map((achievement) => (
          <article className="about-entry" key={achievement.title}>
            <div className="about-entry-meta"><strong>{achievement.dates}</strong></div>
            <div>
              <h3>{achievement.title}</h3>
              {achievement.description && <p className="mb-3 text-sm leading-relaxed">{achievement.description}</p>}
              {achievement.url && (
                <a className="text-link" href={achievement.url} target="_blank" rel="noreferrer">
                  Visit the NSS Platform <ArrowRight size={16} />
                </a>
              )}
            </div>
          </article>
        ))}
      </section>
      <section className="about-lower">
        <div className="about-education"><p className="eyebrow">Education</p>{resume.education.map((item) => <div key={item.institution}><h2>{item.institution}</h2><p>{item.degree}</p><span>{item.dates} · CGPA {item.cgpa}</span></div>)}</div>
        <div className="about-skills"><p className="eyebrow">Tools I work with</p>{skillGroups.map(([group, list]) => <div className="about-skill-group" key={group}><h3>{group}</h3><div>{list.map((skill) => <span key={skill}>{skill}</span>)}</div></div>)}</div>
      </section>
      <div className="about-more"><span>See how that experience came together</span><Link className="text-link" to="/journey">Follow my journey <ArrowRight size={16} /></Link></div>
    </div>
  );
};

export default About;
