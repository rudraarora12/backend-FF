import { useState } from 'react';
import { Link } from 'react-router-dom';
import ExperienceCard from '../components/experience/ExperienceCard';
import OrbitScene from '../components/effects/OrbitScene';
import { companies } from '../data/companies';
import { experiences } from '../data/experiences';

const prepTools = [
  { path: '/questions', icon: '{ }', title: 'Question bank', description: 'Filter practice questions by topic and difficulty.' },
  { path: '/preparation', icon: '▦', title: 'Study planner', description: 'Build a 7-, 14-, or 30-day plan around your interview.' },
  { path: '/interview-connect', icon: '◉', title: 'Mock interviews', description: 'Explore mentors and try the simulated interview room.' },
];

export default function Landing() {
  const [companySlug, setCompanySlug] = useState(companies[0].slug);
  const company = companies.find(item => item.slug === companySlug);

  return (
    <main className="landing-page">
      <section className="prep-hero">
        <div className="prep-intro">
          <p className="prep-kicker">INTERVIEW PREP FOR STUDENTS</p>
          <h1>Study for the <span>interview ahead.</span></h1>
          <p>See what candidates were asked, practice the topics that matter, and make a plan for interview day.</p>
          <div className="prep-actions">
            <Link to="/companies" className="btn btn-primary">Explore companies <span aria-hidden="true">→</span></Link>
            <Link to="/experiences" className="btn btn-outline">Read candidate reports</Link>
          </div>
        </div>

        <OrbitScene />
      </section>

      <div className="prep-workspace">
        <section className="prep-preview" aria-label="Company interview brief">
          <div className="prep-preview-top">
            <label htmlFor="prep-company">Company interview brief</label>
            <select id="prep-company" value={companySlug} onChange={event => setCompanySlug(event.target.value)}>
              {companies.map(item => <option key={item.id} value={item.slug}>{item.name}</option>)}
            </select>
          </div>
          <div className="prep-preview-content" key={company.slug}>
            <h2>{company.name}</h2>
            <p className="prep-role-list">{company.popularRoles.slice(0, 2).join(' • ')}</p>
            <h3>Common topics</h3>
            <ul className="prep-topic-list">
              {company.topTopics.slice(0, 3).map(topic => <li key={topic}>{topic}</li>)}
            </ul>
            <Link to={'/company/' + company.slug} className="prep-text-link">Open interview guide <span aria-hidden="true">↗</span></Link>
          </div>
        </section>

        <section className="prep-home-section" aria-labelledby="prep-tools-heading">
          <header className="prep-section-header">
            <h2 id="prep-tools-heading">Your prep toolkit</h2>
          </header>
          <div className="prep-tool-grid">
            {prepTools.map(tool => (
              <Link key={tool.path} to={tool.path} className="prep-tool">
                <div className="prep-tool-top"><span aria-hidden="true">{tool.icon}</span><span aria-hidden="true">↗</span></div>
                <h3>{tool.title}</h3>
                <p>{tool.description}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>

      <section className="prep-home-section" aria-labelledby="prep-reports-heading">
        <header className="prep-section-header">
          <h2 id="prep-reports-heading">Candidate reports</h2>
          <Link className="prep-text-link" to="/experiences">Browse reports <span aria-hidden="true">→</span></Link>
        </header>
        <div className="experiences-grid">
          {experiences.slice(0, 3).map(experience => <ExperienceCard key={experience.id} experience={experience} />)}
        </div>
      </section>

      <section className="prep-share">
        <div>
          <h2>Just finished an interview?</h2>
          <p>Share the questions you remember to help someone else prepare.</p>
        </div>
        <Link to="/submit" className="btn btn-outline">Share your experience</Link>
      </section>
    </main>
  );
}
