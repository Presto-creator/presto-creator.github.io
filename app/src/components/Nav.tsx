import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { gsap, onAnchorClick, ScrollTrigger } from '../lib/smooth';
import { profile } from '../data';

export type NavLink = readonly [href: string, label: string];

const homeLinks: NavLink[] = [
  ['#journey', 'Experience'],
  ['#work', 'Projects'],
  ['#skills', 'Skills'],
  ['#education', 'Education'],
  ['#about', 'About me'],
  ['#contact', 'Contact']
];

export default function Nav({ links = homeLinks, home = '#top' }: { links?: NavLink[]; home?: string }) {
  const bar = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const st = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: s => gsap.set(bar.current, { scaleX: s.progress })
    });
    const triggers = links
      .filter(([href]) => href.startsWith('#') && document.querySelector(href))
      .map(([href]) =>
        ScrollTrigger.create({
          trigger: href,
          start: 'top 45%',
          end: 'bottom 45%',
          onToggle: s => s.isActive && setActive(href)
        })
      );
    return () => {
      st.kill();
      triggers.forEach(t => t.kill());
    };
  }, [links]);

  const go = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setOpen(false);
    onAnchorClick(e);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div ref={bar} className="h-[2px] origin-left scale-x-0 bg-acc" />
      <nav className="wrap mt-3 flex items-center justify-between gap-3 rounded-full border border-ink/10 bg-bg/85 py-2 pr-2 pl-4 backdrop-blur-xl">
        <a href={home} onClick={go} className="flex min-h-11 items-center gap-2.5 text-sm font-medium">
          <span className="serif grid size-8 place-items-center rounded-lg bg-ink text-[13px] font-bold text-white">
            PL
          </span>
          <span className="font-semibold">Preston Leigh</span>
        </a>
        <ul className="hidden items-center gap-0.5 lg:flex">
          {links.map(([href, label]) => (
            <li key={href}>
              <a
                href={href}
                onClick={go}
                className={`relative inline-flex min-h-11 items-center rounded-full px-3 text-sm transition-colors ${active === href ? 'text-acc' : 'text-mute hover:text-ink'}`}
              >
                {active === href && (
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
            className="grid size-11 place-items-center rounded-full border border-ink/10 lg:hidden"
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
            className="wrap mt-2 rounded-3xl border border-ink/10 bg-panel p-3 backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25 }}
          >
            {links.map(([href, label], i) => (
              <motion.a
                key={href}
                href={href}
                onClick={go}
                className="flex min-h-12 items-center justify-between rounded-2xl px-4 text-lg hover:bg-panel-2"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0, transition: { delay: 0.04 * i } }}
              >
                {label}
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
