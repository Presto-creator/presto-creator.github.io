import { useSmoothScroll, useInitialHash } from './lib/smooth';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Work from './components/Work';
import Experience from './components/Experience';
import About from './components/About';
import Skills from './components/Skills';
import Archive from './components/Archive';
import Contact from './components/Contact';

export default function App() {
  useSmoothScroll();
  useInitialHash();
  return (
    <>
      <div className="board" aria-hidden="true" />
      <Nav />
      <main>
        <Hero />
        <Work />
        <Experience />
        <About />
        <Skills />
        <Archive />
        <Contact />
      </main>
    </>
  );
}
