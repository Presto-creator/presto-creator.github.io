import { useEffect } from 'react';
import { useSmoothScroll, scrollToId, ScrollTrigger } from './lib/smooth.js';
import { hashTab } from './lib/hash.js';
import Nav from './components/Nav.jsx';
import SignalRail from './components/SignalRail.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Journey from './components/Journey.jsx';
import Work from './components/Work.jsx';
import Skills from './components/Skills.jsx';
import Archive from './components/Archive.jsx';
import Contact from './components/Contact.jsx';

export default function App() {
  useSmoothScroll();

  // Honor links like index.html#first once the layout has settled.
  useEffect(() => {
    const id = window.location.hash.replace('#', '');
    if (!id) return undefined;
    const t = setTimeout(() => {
      ScrollTrigger.refresh();
      scrollToId(hashTab() ? 'archive' : id);
    }, 450);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <SignalRail />
      <main id="main">
        <Hero />
        <About />
        <Journey />
        <Work />
        <Skills />
        <Archive />
        <Contact />
      </main>
      <div className="grain" aria-hidden="true" />
    </>
  );
}
