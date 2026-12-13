import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { articles } from '../insights';
import { Newsletter, Reveal } from '../components';

const categories = ['All', 'Strategy', 'Branding', 'Creative', 'Digital', 'Performance', 'Culture'];

export default function Insights() {
  const [category, setCategory] = useState('All');
  const filtered = category === 'All' ? articles : articles.filter(article => article.category === category);
  const featured = articles[0];
  return <main>
    <section className="page-hero insights-hero shell"><div className="hero-topline"><p className="eyebrow"><span className="status-dot" /> Morrow thinking</p><span className="hero-location">No hot takes. Just useful ones.</span></div><div className="page-hero-grid"><h1>Ideas worth<br /><span>thinking about.</span></h1><div><p>Notes on brands, creativity and growth from the people doing the work. No jargon. No gurus. Just what we’re learning.</p></div></div></section>
    <section className="featured-article shell"><Link to={`/insights/${featured.slug}`} className="featured-article-image"><img src={featured.image} alt="A team sharing ideas in a strategy workshop" /><span>Featured perspective <ArrowUpRight /></span></Link><div><p className="eyebrow">{featured.category} · {featured.date}</p><h2>{featured.title}</h2><p>{featured.excerpt}</p><Link to={`/insights/${featured.slug}`}>Read the article <ArrowRight size={18} /></Link><span>{featured.readTime}</span></div></section>
    <section className="articles-section section shell"><div className="articles-toolbar"><p className="eyebrow">Browse the journal</p><div className="article-filters" role="group" aria-label="Filter articles">{categories.map(item => <button key={item} className={category === item ? 'active' : ''} onClick={() => setCategory(item)} aria-pressed={category === item}>{item}</button>)}</div></div><div className="articles-grid">{filtered.map((article, i) => <Reveal key={article.slug} delay={(i % 3) * 70}><Link to={`/insights/${article.slug}`} className="article-card"><div className="article-card-image"><img src={article.image} alt="" loading="lazy" /><span><ArrowUpRight /></span></div><div className="article-card-meta"><span>{article.category}</span><span>{article.readTime}</span></div><h2>{article.title}</h2><p>{article.excerpt}</p><div className="article-date">{article.date}<ArrowRight size={16} /></div></Link></Reveal>)}</div></section>
    <section className="newsletter-section"><div className="shell"><div><p className="eyebrow light">The Morrow memo</p><h2>A little less noise.<br />A little more <span>signal.</span></h2></div><Newsletter /></div></section>
  </main>;
}
