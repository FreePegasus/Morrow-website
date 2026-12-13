import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, ArrowRight, Menu, X, Check, ChevronDown } from 'lucide-react';

export function Logo({ light = false }) {
  return (
    <Link to="/" className={`logo ${light ? 'logo-light' : ''}`} aria-label="Morrow home">
      <svg viewBox="0 0 38 38" aria-hidden="true"><path d="M3 29V9h6l10 11L29 9h6v20h-7V20l-9 10-9-10v9z" fill="currentColor" /></svg>
      <span>MORROW<sup>®</sup></span>
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const links = [['/work', 'Work'], ['/services', 'Services'], ['/about', 'About'], ['/insights', 'Insights']];

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="header-inner shell">
        <Logo />
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(([to, label]) => <NavLink key={to} to={to} className={({ isActive }) => isActive ? 'active' : ''}>{label}</NavLink>)}
        </nav>
        <Link to="/contact" className="header-cta">Let’s talk <ArrowUpRight size={17} /></Link>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X /> : <Menu />}</button>
      </div>
      <div id="mobile-menu" className={`mobile-menu ${open ? 'open' : ''}`} aria-hidden={!open}>
        <nav aria-label="Mobile navigation">
          {links.map(([to, label], i) => <NavLink key={to} to={to}><span>0{i + 1}</span>{label}<ArrowUpRight /></NavLink>)}
          <NavLink to="/contact"><span>05</span>Contact<ArrowUpRight /></NavLink>
        </nav>
        <div className="mobile-menu-bottom"><span>New York · London · Everywhere</span><a href="mailto:hello@morrow.studio">hello@morrow.studio</a></div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-top">
          <p className="eyebrow light">Have something in mind?</p>
          <Link to="/contact" className="footer-heading">Let’s make it <span>happen.</span><ArrowUpRight /></Link>
        </div>
        <div className="footer-grid">
          <div><Logo light /><p className="footer-tagline">Independent thinking.<br />Collective ambition.</p></div>
          <div className="footer-column"><p>Explore</p><Link to="/work">Work</Link><Link to="/services">Services</Link><Link to="/about">About</Link><Link to="/insights">Insights</Link></div>
          <div className="footer-column"><p>Connect</p><a href="https://www.instagram.com" target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://www.linkedin.com" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://www.behance.net" target="_blank" rel="noreferrer">Behance ↗</a></div>
          <div className="footer-column footer-contact"><p>Start a conversation</p><a href="mailto:hello@morrow.studio">hello@morrow.studio</a><span>New York · London<br />Working worldwide</span></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Morrow Studio. All rights reserved.</span><div><Link to="/privacy">Privacy</Link><button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Back to top ↑</button></div></div>
      </div>
    </footer>
  );
}

export function ArrowLink({ to, children, light = false, className = '' }) {
  return <Link to={to} className={`arrow-link ${light ? 'light' : ''} ${className}`}>{children}<span><ArrowUpRight size={18} /></span></Link>;
}

export function ButtonLink({ to, children, dark = true, className = '' }) {
  return <Link to={to} className={`button ${dark ? 'button-dark' : 'button-light'} ${className}`}>{children}<ArrowUpRight size={19} /></Link>;
}

export function SectionHead({ eyebrow, title, action, children, dark = false }) {
  return <div className={`section-head ${dark ? 'dark' : ''}`}><div><p className={`eyebrow ${dark ? 'light' : ''}`}>{eyebrow}</p><h2>{title}</h2></div>{action || children}</div>;
}

export function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = ref.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.unobserve(node); }
    }, { threshold: 0.08 });
    if (node) observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} style={{ '--reveal-delay': `${delay}ms` }} className={`reveal ${visible ? 'is-visible' : ''} ${className}`}>{children}</div>;
}

export function Marquee({ items, dark = false }) {
  return <div className={`marquee ${dark ? 'dark' : ''}`}><div className="marquee-track">{[...items, ...items].map((item, i) => <span key={i}>{item}<svg viewBox="0 0 30 30" aria-hidden="true"><path d="M15 0v30M0 15h30M4.4 4.4l21.2 21.2M4.4 25.6L25.6 4.4" /></svg></span>)}</div></div>;
}

export function ProjectCard({ project, large = false }) {
  return <Link to={`/work/${project.slug}`} className={`project-card ${large ? 'large' : ''}`}>
    <div className="project-image" style={{ background: project.color }}><img src={project.image} alt={`${project.name} — ${project.title}`} loading="lazy" /><span className="project-view">View case <ArrowUpRight size={18} /></span></div>
    <div className="project-meta"><div><h3>{project.name}</h3><p>{project.title}</p></div><span>{project.category}</span></div>
  </Link>;
}

export function Accordion({ items }) {
  const [active, setActive] = useState(0);
  return <div className="accordion">{items.map((item, i) => <div className={`accordion-item ${active === i ? 'active' : ''}`} key={item.question || item.title}>
    <button onClick={() => setActive(active === i ? -1 : i)} aria-expanded={active === i}><span>{item.question || item.title}</span><ChevronDown /></button>
    <div className="accordion-answer"><div><p>{item.answer || item.description}</p></div></div>
  </div>)}</div>;
}

export function ContactForm({ compact = false }) {
  const [form, setForm] = useState({ name: '', email: '', company: '', budget: '', message: '', services: [] });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const serviceOptions = ['Brand strategy', 'Creative & branding', 'Digital experiences', 'Performance & growth', 'Content & social'];
  const update = (e) => { setForm({ ...form, [e.target.name]: e.target.value }); setErrors({ ...errors, [e.target.name]: '' }); };
  const toggleService = (service) => setForm({ ...form, services: form.services.includes(service) ? form.services.filter(s => s !== service) : [...form.services, service] });
  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = 'Please tell us your name.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Please enter a valid email address.';
    if (!form.message.trim()) next.message = 'Tell us a little about your project.';
    setErrors(next);
    if (!Object.keys(next).length) { setSubmitted(true); }
  };
  if (submitted) return <div className="form-success" role="status"><span><Check size={30} /></span><p className="eyebrow">Message received</p><h3>Thanks, {form.name.split(' ')[0]}.</h3><p>Your project sounds interesting. We’ll read through the details and get back to you within two business days.</p><button onClick={() => { setSubmitted(false); setForm({ name: '', email: '', company: '', budget: '', message: '', services: [] }); }}>Send another message <ArrowRight size={16} /></button></div>;
  return <form className={`contact-form ${compact ? 'compact' : ''}`} onSubmit={submit} noValidate>
    <div className="form-row"><label><span>Your name *</span><input name="name" value={form.name} onChange={update} placeholder="Jane Smith" autoComplete="name" aria-invalid={!!errors.name} />{errors.name && <small className="field-error">{errors.name}</small>}</label><label><span>Work email *</span><input name="email" type="email" value={form.email} onChange={update} placeholder="jane@company.com" autoComplete="email" aria-invalid={!!errors.email} />{errors.email && <small className="field-error">{errors.email}</small>}</label></div>
    {!compact && <><div className="form-row"><label><span>Company</span><input name="company" value={form.company} onChange={update} placeholder="Your company" autoComplete="organization" /></label><label><span>Project budget</span><select name="budget" value={form.budget} onChange={update}><option value="">Select a range</option><option>$15k – $30k</option><option>$30k – $60k</option><option>$60k – $100k</option><option>$100k+</option><option>Not sure yet</option></select></label></div><fieldset className="service-checks"><legend>What can we help with?</legend><div>{serviceOptions.map(service => <label key={service}><input type="checkbox" checked={form.services.includes(service)} onChange={() => toggleService(service)} /><span>{service}<Check size={13} /></span></label>)}</div></fieldset></>}
    <label className="message-field"><span>Tell us about the project *</span><textarea name="message" value={form.message} onChange={update} placeholder="A little about your goals, timing, and what success looks like…" rows={compact ? 3 : 5} aria-invalid={!!errors.message} />{errors.message && <small className="field-error">{errors.message}</small>}</label>
    <div className="form-submit"><p>By submitting, you agree to our <Link to="/privacy">privacy policy</Link>.</p><button className="button button-dark" type="submit">Send inquiry <ArrowUpRight size={19} /></button></div>
  </form>;
}

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [state, setState] = useState('idle');
  const submit = e => {
    e.preventDefault();
    if (/^\S+@\S+\.\S+$/.test(email)) setState('success');
    else setState('error');
  };
  return <form className="newsletter" onSubmit={submit} noValidate>{state === 'success' ? <p className="newsletter-success"><Check size={18} /> You’re on the list. See you in your inbox.</p> : <><label htmlFor="newsletter-email">Good thinking, delivered monthly.</label><div><input id="newsletter-email" type="email" value={email} onChange={e => { setEmail(e.target.value); setState('idle'); }} placeholder="Your email address" aria-label="Email address" aria-invalid={state === 'error'} /><button aria-label="Subscribe to newsletter"><ArrowRight /></button></div>{state === 'error' && <small className="field-error">Please enter a valid email.</small>}<p>No noise. Unsubscribe whenever.</p></>}</form>;
}
