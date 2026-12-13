import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, Check } from 'lucide-react';
import { Accordion, ArrowLink, ButtonLink, Reveal } from '../components';
import { services } from '../data';

const faqs = [
  { question: 'What kind of clients do you work with?', answer: 'We partner with ambitious startups, scale-ups and established organizations across consumer, technology, hospitality and culture. The common thread is a team that wants to make meaningful change—not just more marketing.' },
  { question: 'Do you take on one-off projects?', answer: 'Yes. We take on focused brand, campaign and digital projects as well as ongoing growth partnerships. We’ll recommend the setup that best fits the challenge, your internal team and your goals.' },
  { question: 'How do your engagements usually start?', answer: 'Every engagement begins with a conversation and a focused discovery phase. We get close to your business, audience and ambitions, then align on the opportunity, scope and measures of success before making anything.' },
  { question: 'What does a typical project cost?', answer: 'Focused projects typically begin around $15k, while larger brand and digital engagements often range from $40k to $100k+. Ongoing partnerships are scoped monthly. We’ll always be transparent about where your investment goes.' },
  { question: 'Can you work with our in-house team?', answer: 'Absolutely. Some of our best work happens alongside in-house teams. We can lead the whole engagement, fill a specific capability gap or provide senior strategic direction while your team executes.' },
];

export default function Services() {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
  }, [hash]);
  return <main>
    <section className="page-hero services-hero shell"><div className="hero-topline"><p className="eyebrow"><span className="status-dot" /> Capabilities</p><span className="hero-location">Built around your next move</span></div><div className="page-hero-grid"><h1>Big-picture<br />thinking. <span>Real-</span><br />world impact.</h1><div><p>From first thought to final conversion, we bring the right mix of thinking and making to every challenge.</p><span className="page-hero-note"><ArrowDown size={17} /> Explore our capabilities</span></div></div><div className="services-hero-art"><div><span>One partner</span><strong>Every<br />angle.</strong><svg viewBox="0 0 120 120" className="brand-star" aria-hidden="true"><path d="M60 0c0 40 20 60 60 60-40 0-60 20-60 60C60 80 40 60 0 60 40 60 60 40 60 0Z" fill="currentColor" /></svg></div><img src="https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1600&q=85" alt="A colorful selection of creative design work" /></div></section>
    <section className="services-index section shell"><div className="services-index-intro"><p className="eyebrow">How we can help</p><h2>Specialists in our craft.<br />Generalists in your business.</h2><p>No handoffs between disconnected teams. Our specialists work together from day one, so every decision adds up to something bigger.</p></div><div className="service-detail-list">{services.map((service, i) => <Reveal key={service.slug}><article id={service.slug} className="service-detail"><div className="service-detail-number">({service.number})</div><div className="service-detail-main"><h3>{service.title}</h3><p>{service.description}</p><Link to="/contact">Let’s talk about it <ArrowUpRight size={18} /></Link></div><ul>{service.items.map(item => <li key={item}><ArrowUpRight size={15} />{item}</li>)}</ul></article></Reveal>)}</div></section>
    <section className="process-section section"><div className="shell"><div className="process-head"><p className="eyebrow light">Our process</p><h2>Clear thinking.<br /><span>No black box.</span></h2><p>A collaborative process designed to get to the right answer, not just the first one.</p></div><div className="process-grid">{[
      ['01', 'Get curious', 'We listen, ask questions and get under the skin of your business, audience and ambition.'],
      ['02', 'Find the focus', 'We turn what we learn into a sharp strategy and a brief everyone can believe in.'],
      ['03', 'Make it matter', 'We explore, create and refine together—bringing the idea to life across the right channels.'],
      ['04', 'Keep moving', 'We launch, learn and improve. Good enough is never where the good work ends.'],
    ].map(([number, title, text]) => <div className="process-card" key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></div>)}</div></div></section>
    <section className="services-faq section shell"><div><p className="eyebrow">The practical stuff</p><h2>Good questions.<br />Straight answers.</h2><p>Still wondering about something?</p><ArrowLink to="/contact">Ask us directly</ArrowLink></div><Accordion items={faqs} /></section>
  </main>;
}
