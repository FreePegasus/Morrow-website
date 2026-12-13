import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { articles } from '../insights';
import { ButtonLink } from '../components';

export default function Article() {
  const { slug } = useParams();
  const index = articles.findIndex(article => article.slug === slug);
  if (index === -1) return <main className="not-found shell"><p className="eyebrow">Article not found</p><h1>Back to the good thinking.</h1><ButtonLink to="/insights">Explore insights</ButtonLink></main>;
  const article = articles[index];
  const related = articles.filter((_, i) => i !== index).slice(0, 3);
  return <main className="article-page">
    <article><header className="article-header shell"><Link to="/insights" className="back-link"><ArrowLeft size={16} /> All insights</Link><div className="article-header-meta"><span>{article.category}</span><span>{article.date}</span><span>{article.readTime}</span></div><h1>{article.title}</h1><p>{article.excerpt}</p><div className="article-byline"><div className="person-avatar">MB</div><div><strong>Maya Bennett</strong><span>Founder & Strategy Director</span></div></div></header><div className="article-lead-image shell"><img src={article.image} alt="" /></div><div className="article-body shell"><aside><span>In this article</span>{article.sections.map((section, i) => <a key={section.heading} href={`#section-${i + 1}`}>{section.heading}</a>)}<div className="article-share"><span>Share</span><a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={13} /></a><a href={`mailto:?subject=${encodeURIComponent(article.title)}&body=${encodeURIComponent(window.location.href)}`}>Email <ArrowUpRight size={13} /></a></div></aside><div className="article-copy"><p className="article-intro">{article.intro}</p>{article.sections.map((section, i) => <section id={`section-${i + 1}`} key={section.heading}><span>0{i + 1}</span><h2>{section.heading}</h2>{section.body.split('\n\n').map((p, j) => <p key={j}>{p}</p>)}</section>)}<blockquote>{article.quote}</blockquote><p>At Morrow, this is the kind of thinking we bring to every partnership: practical, curious and always connected to the bigger picture. If you’re working through a similar challenge, we’d love to hear about it.</p><Link to="/contact" className="article-cta">Continue the conversation <ArrowUpRight /></Link></div></div></article>
    <section className="related-articles section shell"><div className="related-head"><p className="eyebrow">Keep reading</p><Link to="/insights">View all insights <ArrowRight size={17} /></Link></div><div className="articles-grid">{related.map(item => <Link to={`/insights/${item.slug}`} className="article-card" key={item.slug}><div className="article-card-image"><img src={item.image} alt="" loading="lazy" /></div><div className="article-card-meta"><span>{item.category}</span><span>{item.readTime}</span></div><h2>{item.title}</h2></Link>)}</div></section>
  </main>;
}
