import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, ArrowRight, Plus } from 'lucide-react';
import { ArrowLink, ButtonLink, Marquee, ProjectCard, Reveal, SectionHead } from '../components';
import { projects, services } from '../data';

const star = <svg viewBox="0 0 120 120" className="brand-star" aria-hidden="true"><path d="M60 0c0 40 20 60 60 60-40 0-60 20-60 60C60 80 40 60 0 60 40 60 60 40 60 0Z" fill="currentColor" /></svg>;

export default function Home() {
  return <main>
    <section className="home-hero shell">
      <div className="hero-topline"><p className="eyebrow"><span className="status-dot" /> Independent digital marketing agency</p><span className="hero-location">New York · London · Everywhere</span></div>
      <h1>We turn attention<br />into <span className="accent-word">advantage.<svg viewBox="0 0 450 20" preserveAspectRatio="none" aria-hidden="true"><path d="M2 14C110 3 292 3 447 9" /></svg></span></h1>
      <div className="hero-intro"><div className="hero-scroll"><ArrowDown size={18} /><span>Scroll to explore</span></div><div className="hero-intro-copy"><p>We bring strategy, creativity and performance together to build brands people choose—and businesses that grow.</p><div><ButtonLink to="/work">Explore our work</ButtonLink><ArrowLink to="/contact">Start a project</ArrowLink></div></div></div>
      <div className="home-visual">
        <div className="visual-panel"><p>What we bring to the table</p><div className="visual-links">{['Strategy', 'Creative', 'Digital', 'Growth'].map(item => <Link to="/services" key={item}>{item}<ArrowUpRight /></Link>)}</div>{star}<span className="visual-panel-foot">One team. Every angle.</span></div>
        <div className="visual-image"><img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1800&q=88" alt="The Morrow team collaborating around a table" /><div className="visual-caption"><span className="status-dot" /> Good people. Great work. Real impact.</div><div className="visual-stamp"><span>EST.</span><strong>2017</strong></div></div>
      </div>
    </section>

    <section className="client-strip shell"><p>In good company</p><div className="client-logos"><span>northline<span className="logo-plus">+</span></span><span className="client-serif">Noma</span><span>S O L I S</span><span className="client-wide">COMMON<br />GROUND</span><span className="client-italic">field notes</span><span>AFTER/HOURS</span></div></section>

    <section className="home-services section shell">
      <div className="home-services-intro"><p className="eyebrow">What we do</p><Reveal><h2>Not just more noise.<br /><span>More meaning.</span><br />More momentum.</h2></Reveal><div><p>We’re a full-service independent agency for brands with somewhere to go. Think of us as an extension of your team—just with a few more perspectives.</p><ArrowLink to="/services">See all capabilities</ArrowLink></div></div>
      <div className="service-rows">{services.map((service, i) => <Reveal key={service.slug} delay={i * 45}><Link to={`/services#${service.slug}`} className="service-row"><span className="service-number">{service.number}</span><h3>{service.title}</h3><p>{service.short}</p><span className="service-arrow"><ArrowUpRight /></span></Link></Reveal>)}</div>
    </section>

    <section className="work-section section shell">
      <SectionHead eyebrow="Selected work" title={<>Built together.<br />Proven out there.</>} action={<ArrowLink to="/work">View all work</ArrowLink>} />
      <div className="home-projects"><Reveal><ProjectCard project={projects[0]} large /></Reveal><Reveal delay={100}><ProjectCard project={projects[1]} large /></Reveal></div>
      <div className="home-project-wide"><Reveal><ProjectCard project={projects[2]} large /></Reveal></div>
    </section>

    <section className="impact-section section"><div className="shell"><div className="impact-heading"><p className="eyebrow light">The impact</p>{star}<h2>Good work gets noticed.<br /><span>Great work gets results.</span></h2></div><div className="impact-stats"><div><strong>28<span>+</span></strong><p>brands moved forward</p></div><div><strong>94<span>%</span></strong><p>of our clients stay with us</p></div><div><strong>3.8<span>×</span></strong><p>average return on investment</p></div><div><strong>12</strong><p>industry awards, and counting</p></div></div><p className="impact-note">A few numbers we’re proud of. The partnerships behind them matter more.</p></div></section>

    <section className="about-teaser section shell"><Reveal className="about-teaser-image"><img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85" alt="Morrow's creative team in the studio" loading="lazy" /><div className="about-image-label">Different minds.<br />One direction.</div></Reveal><div className="about-teaser-copy"><p className="eyebrow">This is Morrow</p><h2>Small by design.<br /><span>Big on ambition.</span></h2><p>We’re strategists, designers, writers and growth thinkers who believe the best work happens when we work together. No silos. No ego. Just a shared drive to make something matter.</p><ButtonLink to="/about">Meet Morrow</ButtonLink><div className="about-teaser-values"><span>Curious, always</span><span>Clear over clever</span><span>Better, together</span></div></div></section>

    <section className="testimonial-section section"><div className="shell testimonial-inner"><div className="quote-mark">“</div><blockquote>Morrow didn’t just understand our brand. They understood where we wanted to go—and gave us the clarity and creative firepower to get there.</blockquote><div className="testimonial-person"><div className="person-avatar">AH</div><div><strong>Amelia Hart</strong><span>Co-founder, NOMA</span></div></div></div></section>

    <section className="home-insights section shell"><SectionHead eyebrow="Fresh thinking" title="Ideas worth sharing." action={<ArrowLink to="/insights">Explore insights</ArrowLink>} /><div className="insight-preview-grid">{[
      ['The new rules of brand relevance', 'Strategy', '6 min read', 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=85', 'brand-relevance'],
      ['Why attention isn’t the same as impact', 'Performance', '4 min read', 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=85', 'attention-vs-impact'],
      ['Building a brand people want to belong to', 'Culture', '7 min read', 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=85', 'brands-and-belonging'],
    ].map(([title, tag, time, image, slug]) => <Link to={`/insights/${slug}`} className="insight-card" key={slug}><div className="insight-image"><img src={image} alt="" loading="lazy" /><span><ArrowUpRight /></span></div><div className="insight-meta"><span>{tag}</span><span>{time}</span></div><h3>{title}</h3></Link>)}</div></section>
  </main>;
}
