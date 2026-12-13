import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { gsap, onAnchorClick, ScrollTrigger } from '../lib/smooth';
import { profile } from '../data';
import { COIN_COUNT, useGame } from '../lib/game';
import { sound } from '../lib/sound';
import SoundToggle from './SoundToggle';

const stages = [
  ['about', 'Player', '1-1'],
  ['journey', 'World map', '1-2'],
  ['work', 'Cartridges', '1-3'],
  ['skills', 'Skill tree', '1-4'],
  ['archive', 'Save files', '1-5'],
  ['contact', 'Continue', '1-6']
] as const;

export default function Hud() {
  const xp = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState('1-0');
  const [open, setOpen] = useState(false);
  const { coins } = useGame();

  useEffect(() => {
    const st = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: s => gsap.set(xp.current, { scaleX: s.progress })
    });
    const ts = stages.map(([id, , n]) =>
      ScrollTrigger.create({
        trigger: `#${id}`,
        start: 'top 50%',
        end: 'bottom 50%',
        onToggle: s => s.isActive && setStage(n)
      })
    );
    return () => [st, ...ts].forEach(t => t.kill());
  }, []);

  const go = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setOpen(false);
    sound.play('click');
    onAnchorClick(e);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 pt-3">
        <div className="wrap flex items-center gap-3 rounded-2xl border-2 border-[#3a3175] bg-deep/85 py-1.5 pr-1.5 pl-3 backdrop-blur-md">
          <a href="#top" onClick={go} className="pix flex min-h-11 shrink-0 items-center gap-2 text-sm">
            <span className="grid size-8 place-items-center rounded-lg bg-coral text-night">P1</span>
            <span className="hidden sm:inline">Preston</span>
          </a>
          <div className="flex min-w-0 flex-1 items-center gap-2">
            <span className="pix hidden text-xs text-mute sm:inline">XP</span>
            <div
              className="relative h-3 flex-1 overflow-hidden rounded-full bg-plum-2"
              role="progressbar"
              aria-label="Page progress"
            >
              <div ref={xp} className="absolute inset-0 origin-left scale-x-0 rounded-full bg-coral" />
            </div>
            <span className="pix w-14 shrink-0 text-right text-xs text-mute">{stage}</span>
          </div>
          <span className="pix flex shrink-0 items-center gap-1.5 text-sm" title="Hidden coins found">
            <span
              className="inline-block size-3.5 rounded-full border-2 border-[#ffe3e7] bg-coral"
              aria-hidden="true"
            />
            {coins.length}/{COIN_COUNT}
          </span>
          <SoundToggle className="grid size-11 shrink-0 place-items-center rounded-xl text-mute hover:text-coral" />
          <button
            type="button"
            onClick={() => setOpen(o => !o)}
            aria-expanded={open}
            className="pix grid h-11 shrink-0 place-items-center rounded-xl bg-plum-2 px-3 text-xs"
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 grid place-items-center bg-deep/80 p-5 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.nav
              className="box w-full max-w-md p-5"
              initial={{ scale: 0.85, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', bounce: 0.4 }}
              onClick={e => e.stopPropagation()}
              aria-label="Stage select"
            >
              <p className="pix text-center text-coral">Stage select</p>
              <ul className="mt-4 space-y-2">
                {stages.map(([id, label, n]) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      onClick={go}
                      onPointerEnter={() => sound.tick(Number(n.slice(-1)))}
                      className={`flex min-h-12 items-center justify-between rounded-xl px-4 text-lg font-semibold transition-colors hover:bg-coral hover:text-night ${stage === n ? 'bg-plum-2' : ''}`}
                    >
                      {label}
                      <span className="pix text-xs">{n}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <a href={profile.links.resume} target="_blank" rel="noreferrer" className="gbtn mt-5 w-full">
                Résumé ↗
              </a>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
