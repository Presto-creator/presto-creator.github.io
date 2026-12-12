import { useEffect } from 'react';
import { useSmoothScroll, scrollToId, ScrollTrigger } from './lib/smooth.js';
import { hashTab } from './lib/hash.js';
import ClickSpark from './reactbits/ClickSpark.jsx';
import Hud from './components/Hud.jsx';
import Hero from './components/Hero.jsx';
import Player from './components/Player.jsx';
import Worlds from './components/Worlds.jsx';
import Bosses from './components/Bosses.jsx';
import Inventory from './components/Inventory.jsx';
import Saves from './components/Saves.jsx';
import Continue from './components/Continue.jsx';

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
    <ClickSpark sparkColor={['#ffd23f', '#ff5fa2', '#5ce1e6']} sparkSize={12} sparkRadius={26} sparkCount={10} shape="star" duration={520}>
      <a className="skip" href="#main">Skip to content</a>
      <Hud />
      <main id="main">
        <Hero />
        <Player />
        <Worlds />
        <Bosses />
        <Inventory />
        <Saves />
        <Continue />
      </main>
    </ClickSpark>
  );
}
