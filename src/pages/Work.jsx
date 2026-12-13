import { useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { Marquee, ProjectCard, Reveal } from '../components';
import { projects } from '../data';

const filters = ['All', 'Branding', 'Digital', 'Strategy', 'Campaigns', 'Content', 'Growth'];

export default function Work() {
  const [filter, setFilter] = useState('All');
  const filtered = filter === 'All' ? projects : projects.filter(project => project.tags.includes(filter));
  return <main>
    <section className="page-hero work-hero shell"><div className="hero-topline"><p className="eyebrow"><span className="status-dot" /> Selected work · 2023–2025</p><span className="hero-location">Made with ambition</span></div><div className="page-hero-grid"><h1>Work that<br /><span>works.</span></h1><div><p>Different industries. Different challenges. One shared belief: brave thinking and sharp execution move business forward.</p><span className="page-hero-note"><ArrowDown size={17} /> A few things we’ve made together</span></div></div></section>
    <section className="work-index shell"><div className="work-filters" role="group" aria-label="Filter projects by service">{filters.map(item => <button key={item} className={filter === item ? 'active' : ''} onClick={() => setFilter(item)} aria-pressed={filter === item}>{item}<span>{item === 'All' ? projects.length : projects.filter(p => p.tags.includes(item)).length}</span></button>)}</div><p className="results-count" aria-live="polite">Showing {filtered.length} {filtered.length === 1 ? 'project' : 'projects'}</p><div className="work-grid">{filtered.map((project, i) => <Reveal key={project.slug} delay={(i % 2) * 80}><ProjectCard project={project} /></Reveal>)}</div></section>
    <Marquee items={['Strategy that clarifies', 'Creative that connects', 'Digital that converts', 'Growth that lasts']} />
  </main>;
}
