import { useEffect, useRef, useState } from 'react';
import { onAnchorClick, getLenis, ScrollTrigger } from '../lib/smooth.js';
import { profile } from '../data.js';

export const levels = [
  { id: 'about', label: 'Player', icon: 'player' },
  { id: 'journey', label: 'Worlds', icon: 'map' },
  { id: 'work', label: 'Bosses', icon: 'star' },
  { id: 'archive', label: 'Saves', icon: 'save' },
  { id: 'contact', label: 'Contact', icon: 'coin' }
];

const paths = {
  player: 'M9 3h6v6H9zM6 11h12v4h-2v6h-3v-4h-2v4H8v-6H6z',
  map: 'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14',
  star: 'M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6L3.3 9.3l6.1-.7z',
  save: 'M5 3h11l3 3v15H5zM8 3v5h8V3M8 13h8v8H8z',
  coin: 'M12 3a9 9 0 110 18 9 9 0 010-18zM12 7v10M9.5 9.5h4a1.5 1.5 0 010 3h-3a1.5 1.5 0 000 3h4'
};

export function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}

// Top bar: an XP bar that fills as you scroll, and the level you are on.
// On phones the section links move to a game-pad style dock at the bottom.
export default function Hud() {
  const bar = useRef(null);
  const [current, setCurrent] = useState(-1);

  useEffect(() => {
    const triggers = levels.map((l, i) =>
      ScrollTrigger.create({
        trigger: `#${l.id}`,
        start: 'top 55%',
        end: 'bottom 55%',
        onToggle: self => self.isActive && setCurrent(i),
        onLeaveBack: () => i === 0 && setCurrent(-1)
      })
    );
    const progress = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: self => {
        if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
      }
    });
    return () => {
      triggers.forEach(t => t.kill());
      progress.kill();
    };
  }, []);

  const go = e => {
    getLenis()?.start();
    onAnchorClick(e);
  };

  const level = current < 0 ? 'Title screen' : levels[current].label;

  return (
    <>
      <header className="hud">
        <a href="#top" className="hud__logo" onClick={go} aria-label="Back to top">
          <span className="pixel">PL</span>
        </a>
        <div className="hud__xp" aria-hidden="true">
          <span className="pixel hud__lvl">
            LV {String(Math.max(current + 1, 0)).padStart(2, '0')} · {level}
          </span>
          <span className="hud__track">
            <i ref={bar} />
          </span>
        </div>
        <nav className="hud__links" aria-label="Sections">
          {levels.map((l, i) => (
            <a key={l.id} href={`#${l.id}`} onClick={go} className={i === current ? 'is-on' : undefined}>
              {l.label}
            </a>
          ))}
        </nav>
        <a className="btn btn--coin hud__cta" href={`mailto:${profile.email}`}>
          Hire me
        </a>
      </header>
      <nav className="dock" aria-label="Sections">
        {levels.map((l, i) => (
          <a key={l.id} href={`#${l.id}`} onClick={go} className={i === current ? 'is-on' : undefined}>
            <Icon name={l.icon} />
            <span>{l.label}</span>
          </a>
        ))}
      </nav>
    </>
  );
}
