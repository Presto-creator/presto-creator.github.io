import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { Flip } from 'gsap/Flip';
import { AnimatePresence, motion } from 'motion/react';
import { gsap, reducedMotion, ScrollTrigger } from '../lib/smooth';
import { featured } from '../data';
import ProjectLinks from './ProjectLinks';
import Heading from './Heading';

gsap.registerPlugin(Flip);

const filters: Record<string, string[] | null> = {
  All: null,
  Software: ['phoenix', 'car-rental', 'asteroid', 'retail', 'pong'],
  Hardware: ['self-driving', 'vibetech', 'ssd'],
  Games: ['asteroid', 'pong'],
  Research: ['self-driving', 'golf']
};

// A project viewer: the selected project fills the screen above, and the strip
// below lets you flip through the rest (arrow keys work too).
export default function Work() {
  const root = useRef<HTMLElement>(null);
  const strip = useRef<HTMLUListElement>(null);
  const [filter, setFilter] = useState('All');
  const shown = featured.filter(p => !filters[filter] || filters[filter]!.includes(p.id));
  const [curId, setCurId] = useState(featured[0].id);
  const flipState = useRef<Flip.FlipState | null>(null);
  const idx = Math.max(
    0,
    shown.findIndex(p => p.id === curId)
  );
  const p = shown[idx];

  const go = (n: number) => setCurId(shown[(n + shown.length) % shown.length].id);

  const choose = (f: string) => {
    if (f === filter) return;
    flipState.current = Flip.getState('.thumb');
    setFilter(f);
    const next = featured.filter(x => !filters[f] || filters[f]!.includes(x.id));
    if (!next.some(x => x.id === curId)) setCurId(next[0].id);
  };

  useEffect(() => {
    const state = flipState.current;
    if (!state) return;
    flipState.current = null;
    if (reducedMotion()) return;
    Flip.from(state, {
      targets: '.thumb',
      duration: 0.6,
      ease: 'expo.inOut',
      absolute: true,
      onEnter: els => gsap.fromTo(els, { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.45 }),
      onLeave: els => gsap.to(els, { opacity: 0, scale: 0.85, duration: 0.3 }),
      onComplete: () => ScrollTrigger.refresh()
    });
  }, [filter]);

  // Keep the selected thumbnail in view inside the strip.
  useEffect(() => {
    const el = strip.current?.querySelector<HTMLElement>(`[data-id="${curId}"]`);
    const box = strip.current;
    if (!el || !box) return;
    const left = el.offsetLeft - (box.clientWidth - el.clientWidth) / 2;
    box.scrollTo({ left, behavior: reducedMotion() ? 'auto' : 'smooth' });
  }, [curId, filter]);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.from('.viewer', {
        y: 50,
        opacity: 0,
        duration: 1.1,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.viewer', start: 'top 85%' }
      });
      gsap.from('.thumb', {
        y: 30,
        opacity: 0,
        stagger: 0.05,
        duration: 0.8,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.thumbs', start: 'top 92%' }
      });
    },
    { scope: root }
  );

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    go(idx + (e.key === 'ArrowRight' ? 1 : -1));
  };

  return (
    <section id="work" ref={root} className="py-24 md:py-32">
      <div className="wrap">
        <Heading
          label="Selected projects"
          intro="Research, hardware, web and games. Pick one below, or use the arrow keys, to see what it is and what I built."
        >
          Projects I’m proud of
        </Heading>

        <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {Object.keys(filters).map(f => (
            <button
              key={f}
              type="button"
              aria-pressed={f === filter}
              onClick={() => choose(f)}
              className={`min-h-11 rounded-full border px-4 text-sm transition-colors ${f === filter ? 'border-acc bg-acc text-white' : 'border-ink/15 text-mute hover:text-ink'}`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="viewer panel overflow-hidden" onKeyDown={onKey} aria-live="polite">
          <div className="grid lg:grid-cols-[1.25fr_1fr]">
            <div className="relative overflow-hidden bg-panel-2">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.img
                  key={p.id}
                  src={p.image}
                  alt=""
                  onError={e => (e.currentTarget.style.visibility = 'hidden')}
                  className="aspect-[16/10] h-full w-full object-cover"
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                />
              </AnimatePresence>
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={p.id}
                className="flex flex-col p-6 md:p-8"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <p className="text-xs text-mute">
                  {String(idx + 1).padStart(2, '0')} / {String(shown.length).padStart(2, '0')}
                </p>
                <h3 className="mt-3 text-2xl leading-tight font-semibold tracking-tight md:text-3xl">{p.title}</h3>
                {p.note && <p className="mt-1 text-sm text-acc">{p.note}</p>}
                <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Built with">
                  {p.tags.map(t => (
                    <li key={t} className="rounded-full bg-acc/10 px-2.5 py-1 text-[11px] text-acc">
                      {t}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 leading-relaxed text-ink/85">{p.text}</p>
                <ProjectLinks links={p.links} className="mt-5" />
                <div className="mt-auto flex gap-2 pt-6">
                  <button type="button" className="btn !px-4" onClick={() => go(idx - 1)} aria-label="Previous project">
                    ←
                  </button>
                  <button type="button" className="btn !px-4" onClick={() => go(idx + 1)} aria-label="Next project">
                    →
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <ul
          ref={strip}
          className="thumbs relative mt-4 flex snap-x gap-3 overflow-x-auto pb-3 [scrollbar-width:thin]"
          aria-label="Projects"
          data-lenis-prevent-horizontal
        >
          {shown.map((f, i) => (
            <li key={f.id} className="thumb shrink-0 snap-start" data-id={f.id} data-flip-id={f.id}>
              <button
                type="button"
                onClick={() => setCurId(f.id)}
                aria-pressed={f.id === p.id}
                className={`group block w-[190px] rounded-2xl border p-2 text-left transition-colors md:w-[210px] ${f.id === p.id ? 'border-acc bg-acc/10' : 'border-ink/10 bg-panel hover:border-ink/30'}`}
              >
                <span className="block overflow-hidden rounded-xl">
                  <img
                    src={f.image}
                    alt=""
                    loading="lazy"
                    onError={e => (e.currentTarget.style.visibility = 'hidden')}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </span>
                <span className="mt-2 line-clamp-2 block min-h-[2.6em] px-1 text-sm leading-snug font-medium">
                  <span className="mr-1.5 text-xs text-mute">{String(i + 1).padStart(2, '0')}</span>
                  {f.title}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
