import { useEffect } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import { Header, Footer, ButtonLink } from './components';
import Home from './pages/Home';
import Work from './pages/Work';
import CaseStudy from './pages/CaseStudy';
import Services from './pages/Services';
import About from './pages/About';
import Insights from './pages/Insights';
import Article from './pages/Article';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';

const pageTitles = {
  '/': 'Morrow® — Independent Digital Marketing Agency',
  '/work': 'Work — Morrow®',
  '/services': 'Services — Morrow®',
  '/about': 'About — Morrow®',
  '/insights': 'Insights — Morrow®',
  '/contact': 'Contact — Morrow®',
  '/privacy': 'Privacy — Morrow®',
};

function RouteEffects() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = pageTitles[pathname] || (pathname.startsWith('/work/') ? 'Case Study — Morrow®' : pathname.startsWith('/insights/') ? 'Insight — Morrow®' : 'Morrow®');
  }, [pathname]);
  return null;
}

function NotFound() {
  return <main className="not-found shell"><span>404</span><p className="eyebrow">A wrong turn</p><h1>Nothing to see here.<br />Yet.</h1><p>The page you’re looking for may have moved. Let’s get you back to something good.</p><ButtonLink to="/">Back to home</ButtonLink></main>;
}

export default function App() {
  return <><RouteEffects /><Header /><Routes><Route path="/" element={<Home />} /><Route path="/work" element={<Work />} /><Route path="/work/:slug" element={<CaseStudy />} /><Route path="/services" element={<Services />} /><Route path="/about" element={<About />} /><Route path="/insights" element={<Insights />} /><Route path="/insights/:slug" element={<Article />} /><Route path="/contact" element={<Contact />} /><Route path="/privacy" element={<Privacy />} /><Route path="*" element={<NotFound />} /></Routes><Footer /></>;
}
