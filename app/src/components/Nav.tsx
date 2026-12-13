import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { gsap, onAnchorClick, ScrollTrigger } from '../lib/smooth';
import { profile } from '../data';
import SoundToggle from './SoundToggle';
import { sound } from '../lib/sound';

const links = [
  ['about', 'About'],
  ['journey', 'Journey'],
  ['work', 'Work'],
  ['archive', 'Archive'],
  ['contact', 'Contact']
] as const;

export default function Nav() {
  const bar = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const st = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: s => gsap.set(bar.current, { scaleX: s.progress })
    });
    const triggers = links.map(([id]) =>
      ScrollTrigger.create({
        trigger: `#${id}`,
        start: 'top 45%',
        end: 'bottom 45%',
        onToggle: s => s.isActive && setActive(id)
      })
    );
    return () => {
      st.kill();
      triggers.forEach(t => t.kill());
    };
  }, []);

  const go = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setOpen(false);
    sound.play('click');
    onAnchorClick(e);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div ref={bar} className="h-[2px] origin-left scale-x-0 bg-acc" />
      <nav className="wrap mt-3 flex items-center justify-between gap-3 rounded-full border border-white/10 bg-bg/70 py-2 pr-2 pl-4 backdrop-blur-xl">
        <a href="#top" onClick={go} className="flex min-h-11 items-center gap-2.5 font-mono text-sm">
          <svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true">
            <rect x="9" y="9" width="14" height="14" rx="2.5" fill="none" stroke="var(--color-acc)" strokeWidth="2" />
            <path d="M16 2v6M16 24v6M2 16h6M24 16h6" stroke="var(--color-acc)" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span>preston.leigh</span>
        </a>
        <ul className="hidden items-center gap-1 md:flex">
          {links.map(([id, label]) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={go}
                className={`relative inline-flex min-h-11 items-center rounded-full px-3.5 text-sm transition-colors ${active === id ? 'text-acc' : 'text-mute hover:text-ink'}`}
              >
                {active === id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-acc/10"
                    transition={{ type: 'spring', bounce: 0.25 }}
                  />
                )}
                <span className="relative">{label}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-1.5">
          <SoundToggle className="grid size-11 place-items-center rounded-full text-mute transition-colors hover:text-acc" />
          <a
            className="btn btn--solid hidden !min-h-11 sm:inline-flex"
            href={profile.links.resume}
            target="_blank"
            rel="noreferrer"
          >
            Résumé
          </a>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-white/10 md:hidden"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(o => !o)}
          >
            <span className="relative block h-3 w-5">
              <span
                className={`absolute left-0 h-[2px] w-5 bg-ink transition-all ${open ? 'top-1.5 rotate-45' : 'top-0'}`}
              />
              <span
                className={`absolute left-0 h-[2px] w-5 bg-ink transition-all ${open ? 'top-1.5 -rotate-45' : 'top-3'}`}
              />
            </span>
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            className="wrap mt-2 rounded-3xl border border-white/10 bg-panel/95 p-3 backdrop-blur-xl md:hidden"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25 }}
          >
            {links.map(([id, label], i) => (
              <motion.a
                key={id}
                href={`#${id}`}
                onClick={go}
                className="flex min-h-12 items-center justify-between rounded-2xl px-4 text-lg hover:bg-white/5"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0, transition: { delay: 0.04 * i } }}
              >
                {label}
                <span className="font-mono text-xs text-mute">0{i + 1}</span>
              </motion.a>
            ))}
            <a
              className="btn btn--solid mt-2 w-full justify-center"
              href={profile.links.resume}
              target="_blank"
              rel="noreferrer"
            >
              Résumé
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
