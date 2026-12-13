import { useSmoothScroll, useInitialHash } from './lib/smooth';
import Nav from './components/Nav';
import Hero from './components/Hero';
import SignalPath from './components/SignalPath';
import About from './components/About';
import Journey from './components/Journey';
import Work from './components/Work';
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
        <SignalPath>
          <About />
          <Journey />
          <Work />
          <Skills />
          <Archive />
          <Contact />
        </SignalPath>
      </main>
    </>
  );
}
