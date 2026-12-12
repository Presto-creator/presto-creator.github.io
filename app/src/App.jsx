import { useEffect } from 'react';
import { useSmoothScroll, scrollToId, ScrollTrigger } from './lib/smooth.js';
import { hashTab } from './lib/hash.js';
import GradualBlur from './reactbits/GradualBlur.jsx';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Manifesto from './components/Manifesto.jsx';
import Chapters from './components/Chapters.jsx';
import Gallery from './components/Gallery.jsx';
import Loop from './components/Loop.jsx';
import Index from './components/Index.jsx';
import Contact from './components/Contact.jsx';

export default function App() {
  useSmoothScroll();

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
      <main id="main">
        <Hero />
        <Manifesto />
        <Chapters />
        <Gallery />
        <Loop />
        <Index />
        <Contact />
      </main>
      <GradualBlur target="page" position="bottom" height="5.5rem" strength={2} layers={6} curve="bezier" exponential zIndex={40} />
    </>
  );
}
