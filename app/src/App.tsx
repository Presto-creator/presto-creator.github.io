import { useSmoothScroll, useInitialHash } from './lib/smooth';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Work from './components/Work';
import Experience from './components/Experience';
import About from './components/About';
import Skills from './components/Skills';
import Archive from './components/Archive';
import Contact from './components/Contact';
import Education from './components/Education';
import Playground from './components/Playground';

export default function App() {
  useSmoothScroll();
  useInitialHash();
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Experience />
        <Work />
        <Skills />
        <Education />
        <About />
        <Playground />
        <Archive />
        <Contact />
      </main>
    </>
  );
}
