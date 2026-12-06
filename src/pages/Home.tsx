import { ArrowDownRight, ArrowRight, Github, Linkedin, Mail, MapPin, MoveUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getResume } from '../data/resumeLoader';

const Home = () => {
  const resume = getResume();
  const role = resume.work_experience[0];
  const project = resume.projects[0];
  const skills = [
    ...resume.technical_skills.languages,
    ...resume.technical_skills.frameworks,
    ...resume.technical_skills.tools,
    ...resume.technical_skills.databases,
  ];

  return (
    <div className="portfolio-home">
      <section className="hero-shell">
        <div className="hero-wrap">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> {role.title} at {role.company}</p>
            <h1>Building the systems<br />behind <span>everyday trust.</span></h1>
            <p className="hero-intro">I’m Ketaki, a backend engineer working on payment authentication, distributed processing, and the tools that keep production moving.</p>
            <div className="hero-actions">
              <Link className="button button-dark" to="/journey">Explore my work <ArrowRight size={17} /></Link>
              <a className="text-link" href={`mailto:${resume.personal.email}`}>Get in touch <MoveUpRight size={15} /></a>
            </div>
            <div className="hero-meta">
              <span><MapPin size={15} /> Bengaluru, India</span>
              <span>Java · Spring Boot · Kafka</span>
            </div>
          </div>
          <div className="portrait-frame">
            <img src="/ketaki-bharati.jpg" alt="Ketaki Bharati" />
            <div className="portrait-note"><span>Currently</span><strong>Making payment flows<br />more dependable</strong></div>
            <span className="portrait-index">01 / 03</span>
          </div>
          <button className="scroll-cue" type="button" onClick={() => document.getElementById('selected-work')?.scrollIntoView({ behavior: 'smooth' })} aria-label="Scroll to selected work"><ArrowDownRight size={19} /></button>
        </div>
      </section>

      <section className="proof-strip" aria-label="Selected impact">
        <div><strong>32<span>+</span></strong><span>Kafka topics re-architected</span></div>
        <div><strong>5</strong><span>Microservices in ICICI 3DS work</span></div>
        <div><strong>35<span>%</span></strong><span>Fewer processing incidents</span></div>
        <div><strong>25<span>%</span></strong><span>Better reconciliation accuracy</span></div>
      </section>

      <section className="content-section" id="selected-work">
        <div className="section-heading">
          <div><p className="eyebrow">Selected work</p><h2>Systems built for<br />real-world traffic.</h2></div>
          <Link className="text-link" to="/journey">See my engineering journey <ArrowRight size={16} /></Link>
        </div>
        <article className="feature-card">
          <div className="feature-copy">
            <p className="eyebrow">01 — Payments · PayU</p>
            <h3>{role.title}</h3>
            <p>On the ACS 3DS Authentication platform, I take production changes from design through release: safer event processing, stronger authentication, and less manual work for the teams running it.</p>
            <ul className="feature-points">
              <li><span>01</span> Conflict-driven Kafka processing with DLQ routing</li>
              <li><span>02</span> Grid-based authentication across five services</li>
              <li><span>03</span> Secure API integrations and automated bank reporting</li>
            </ul>
            <Link className="text-link" to="/about">More about my experience <ArrowRight size={16} /></Link>
          </div>
          <div className="feature-aside">
            <div className="metric-card"><span>Kafka processing incidents</span><strong>−35%</strong><small>after processor framework redesign</small></div>
            <div className="metric-card metric-outline"><span>Manual maintenance effort</span><strong>−40%</strong><small>across 32+ topics</small></div>
          </div>
        </article>
      </section>

      <section className="project-section">
        <div className="project-inner">
          <div className="project-number">02 / COMMUNITY PROJECT</div>
          <div className="project-copy">
            <p className="eyebrow">Beyond the day job</p>
            <h2>{project.name}</h2>
            <p>{project.summary}</p>
            <div className="project-stats"><div><strong>150+</strong><span>pandals mapped</span></div><div><strong>5,000+</strong><span>peak concurrent users</span></div><div><strong>99.9%</strong><span>uptime</span></div></div>
            <a className="text-link" href={project.live_url} target="_blank" rel="noreferrer">Visit the project <MoveUpRight size={16} /></a>
          </div>
          <div className="map-art" aria-hidden="true"><div className="map-grid" /><span className="map-label label-one">PUNE</span><span className="map-label label-two">AARTI · 7:30 PM</span><span className="map-pin"><span /></span><span className="map-route" /></div>
        </div>
      </section>

      <section className="content-section skills-section">
        <div className="section-heading">
          <div><p className="eyebrow">Tools of the trade</p><h2>Practical, dependable<br />building blocks.</h2></div>
          <p className="section-aside">From message processing to persistence and test automation, these are the tools I use in production.</p>
        </div>
        <div className="skill-list">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
      </section>

      <section className="contact-band">
        <div><p className="eyebrow">Have a good problem?</p><h2>Let’s make it<br />work beautifully.</h2></div>
        <div className="contact-side">
          <p>I’m happy to talk about backend engineering, payment systems, or a project with a meaningful purpose.</p>
          <a className="button button-light" href={`mailto:${resume.personal.email}`}>Write to me <ArrowRight size={17} /></a>
          <div className="social-row">
            <a href={resume.links.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer"><Linkedin size={18} /></a>
            <a href={resume.links.github} aria-label="GitHub" target="_blank" rel="noreferrer"><Github size={18} /></a>
            <a href={`mailto:${resume.personal.email}`} aria-label="Email"><Mail size={18} /></a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
