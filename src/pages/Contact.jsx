import { ArrowUpRight, Clock, Mail, MapPin } from 'lucide-react';
import { Accordion, ContactForm } from '../components';

const faqs = [
  { question: 'What happens after I get in touch?', answer: 'We’ll read your note and respond within two business days. If it sounds like a good fit, we’ll set up a relaxed 30-minute call to hear more about your goals and answer any questions.' },
  { question: 'Do you work with early-stage companies?', answer: 'Yes, when the ambition and fit are right. We work with early-stage teams, established brands and organizations at moments of meaningful change. Tell us where you are and where you want to go.' },
  { question: 'Where do you work?', answer: 'Our home bases are New York and London, but our clients and collaborators are worldwide. We’re set up to work smoothly across time zones.' },
];

export default function Contact() {
  return <main>
    <section className="contact-hero shell"><div className="contact-heading"><p className="eyebrow"><span className="status-dot" /> Start a conversation</p><h1>Let’s make<br />something<br /><span>matter.</span></h1><p>Have a project, a challenge or just the beginning of an idea? Tell us where you want to go. We’ll bring the curiosity.</p><div className="contact-direct"><a href="mailto:hello@morrow.studio"><Mail size={18} /><span><small>Prefer email?</small>hello@morrow.studio</span><ArrowUpRight size={18} /></a><div><Clock size={18} /><span><small>Our response time</small>Within two business days</span></div></div></div><div className="contact-form-wrap"><div className="contact-form-heading"><span>Project inquiry</span><span>All fields marked * are required</span></div><ContactForm /></div></section>
    <section className="contact-locations shell"><div><MapPin size={22} /><span>New York</span><p>77 Greene Street, SoHo<br />New York, NY 10012</p><a href="https://maps.google.com/?q=77+Greene+Street+New+York" target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={15} /></a></div><div><MapPin size={22} /><span>London</span><p>18 Willow Street, Shoreditch<br />London EC2A 4BH</p><a href="https://maps.google.com/?q=18+Willow+Street+London" target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={15} /></a></div><div className="contact-careers"><p className="eyebrow">Looking to join us?</p><h2>Good people<br />make good work.</h2><a href="mailto:careers@morrow.studio">careers@morrow.studio <ArrowUpRight size={17} /></a></div></section>
    <section className="contact-faq section shell"><div><p className="eyebrow">Before you ask</p><h2>A few useful<br />answers.</h2></div><Accordion items={faqs} /></section>
  </main>;
}
