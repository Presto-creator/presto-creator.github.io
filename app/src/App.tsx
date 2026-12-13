import { useSmoothScroll, useInitialHash } from './lib/smooth';
import Hud from './components/Hud';
import Hero from './components/Hero';
import Player from './components/Player';
import WorldMap from './components/WorldMap';
import Cartridges from './components/Cartridges';
import SkillTree from './components/SkillTree';
import SaveFiles from './components/SaveFiles';
import Continue from './components/Continue';
import Toasts from './components/Toasts';

export default function App() {
  useSmoothScroll();
  useInitialHash();
  return (
    <>
      <div className="stars" aria-hidden="true" />
      <Hud />
      <main>
        <Hero />
        <Player />
        <WorldMap />
        <Cartridges />
        <SkillTree />
        <SaveFiles />
        <Continue />
      </main>
      <Toasts />
    </>
  );
}
