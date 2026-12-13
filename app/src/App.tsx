import { useSmoothScroll, useInitialHash } from './lib/smooth';
import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import Journey from './components/Journey';
import Work from './components/Work';
import Archive from './components/Archive';
import Contact from './components/Contact';

export default function App() {
  useSmoothScroll();
  useInitialHash();
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Journey />
        <Work />
        <Archive />
        <Contact />
      </main>
    </>
  );
}
