import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { onAnchorClick, ScrollTrigger } from '../lib/smooth';
import { profile } from '../data';
import { sound } from '../lib/sound';
import SoundToggle from './SoundToggle';

const links = [
  ['about', 'About', '02'],
  ['journey', 'Journey', '03'],
  ['work', 'Work', '04'],
  ['archive', 'Archive', '05'],
  ['contact', 'Contact', '06']
] as const;

export default function Nav() {
  const [sheet, setSheet] = useState('01');
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const ts = links.map(([id, , n]) =>
      ScrollTrigger.create({
        trigger: `#${id}`,
        start: 'top 40%',
        end: 'bottom 40%',
        onToggle: s => s.isActive && setSheet(n)
      })
    );
    const top = ScrollTrigger.create({
      start: 80,
      onToggle: s => setSolid(s.isActive),
      onLeaveBack: () => setSheet('01')
    });
    return () => [...ts, top].forEach(t => t.kill());
  }, []);

  const go = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setOpen(false);
    sound.play('click');
    onAnchorClick(e);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${solid ? 'border-b border-rule bg-paper/85 backdrop-blur-md' : ''}`}
    >
      <nav className="wrap flex h-16 items-center justify-between gap-4">
        <a href="#top" onClick={go} className="flex min-h-11 items-center gap-3">
          <span className="grid size-8 place-items-center rounded-md bg-blue font-mono text-sm font-medium text-white">
            PL
          </span>
          <span className="hidden font-medium sm:inline">Preston Leigh</span>
          <span className="tag hidden md:inline">
            · Sheet{' '}
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={sheet}
                className="inline-block text-blue"
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -10, opacity: 0 }}
              >
                {sheet}
              </motion.span>
            </AnimatePresence>{' '}
            / 06
          </span>
        </a>
        <ul className="hidden items-center gap-6 lg:flex">
          {links.map(([id, label]) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={go}
                className="relative inline-flex min-h-11 items-center text-sm after:absolute after:bottom-2.5 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-blue after:transition-transform after:duration-500 hover:after:origin-left hover:after:scale-x-100"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-1">
          <SoundToggle className="grid size-11 place-items-center rounded-full text-mute transition-colors hover:text-blue" />
          <a
            href={profile.links.resume}
            target="_blank"
            rel="noreferrer"
            className="btn btn--blue hidden !min-h-10 !px-4 text-sm sm:inline-flex"
          >
            Résumé
          </a>
          <button
            type="button"
            className="grid size-11 place-items-center lg:hidden"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(o => !o)}
          >
            <span className="tag !text-ink">{open ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-x-0 top-16 bottom-0 bg-paper lg:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.5, ease: [0.7, 0, 0.2, 1] }}
          >
            <div className="wrap grid-paper flex h-full flex-col pt-6">
              {links.map(([id, label, n], i) => (
                <motion.a
                  key={id}
                  href={`#${id}`}
                  onClick={go}
                  className="flex min-h-16 items-baseline justify-between border-b border-rule text-4xl font-semibold tracking-tight"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0, transition: { delay: 0.15 + i * 0.05 } }}
                >
                  {label}
                  <span className="tag">{n}</span>
                </motion.a>
              ))}
              <a
                href={profile.links.resume}
                target="_blank"
                rel="noreferrer"
                className="btn btn--blue mt-8 justify-center"
              >
                Résumé ↗
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
