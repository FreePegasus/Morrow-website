import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { projects } from '../data';
import { ArrowLink, ButtonLink, Reveal } from '../components';

export default function CaseStudy() {
  const { slug } = useParams();
  const index = projects.findIndex(p => p.slug === slug);
  if (index === -1) return <main className="not-found shell"><p className="eyebrow">Case study not found</p><h1>Let’s try another.</h1><ButtonLink to="/work">View all work</ButtonLink></main>;
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  return <main className="case-study">
    <section className="case-hero shell"><Link to="/work" className="back-link"><ArrowLeft size={16} /> All work</Link><div className="case-title"><div><p className="eyebrow">{project.category} · {project.year}</p><h1>{project.name}</h1></div><p>{project.summary}</p></div><h2>{project.title}</h2><div className="case-hero-image" style={{ background: project.color }}><img src={project.image} alt={`${project.name} project`} /></div><div className="case-details"><div><span>Client</span><strong>{project.name}</strong></div><div><span>Year</span><strong>{project.year}</strong></div><div><span>Engagement</span><strong>{project.services[0]}<br />{project.services[1]}</strong></div><div><span>What we did</span><strong>{project.services.join(' · ')}</strong></div></div></section>
    <section className="case-narrative section shell"><div className="case-narrative-label"><p className="eyebrow">The opportunity</p><span>01 / 03</span></div><Reveal><h2>{project.intro}</h2></Reveal></section>
    <section className="case-results"><div className="shell"><p className="eyebrow light">The difference we made</p><div>{project.results.map(result => <div key={result.label}><strong>{result.value}</strong><span>{result.label}</span></div>)}</div></div></section>
    <section className="case-solution section shell"><div className="case-solution-copy"><p className="eyebrow">Our approach · 02 / 03</p><h2>One clear idea.<br />Every touchpoint.</h2><p>{project.solution}</p><ArrowLink to="/services">Explore our capabilities</ArrowLink></div><Reveal className="case-secondary-image"><img src={project.secondaryImage} alt={`${project.name} project detail`} loading="lazy" /></Reveal></section>
    <section className="case-quote"><div className="shell"><span>03 / 03 · In their words</span><blockquote>“{project.quote}”</blockquote><p>{project.person}</p></div></section>
    <section className="next-project shell section"><p className="eyebrow">Next project</p><Link to={`/work/${next.slug}`}><div><span>{next.name}</span><h2>{next.title}</h2></div><span className="next-project-arrow"><ArrowRight /></span></Link></section>
  </main>;
}
