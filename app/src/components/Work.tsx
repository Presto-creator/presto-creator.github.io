import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { Flip } from 'gsap/Flip';
import { AnimatePresence, motion } from 'motion/react';
import { gsap, reducedMotion, ScrollTrigger } from '../lib/smooth';
import { featured, type Project } from '../data';
import { sound } from '../lib/sound';
import ProjectLinks from './ProjectLinks';
import Heading from './Heading';

gsap.registerPlugin(Flip);

const filters: Record<string, string[] | null> = {
  All: null,
  Software: ['phoenix', 'car-rental', 'asteroid', 'retail', 'pong'],
  Hardware: ['self-driving', 'ssd'],
  Games: ['asteroid', 'pong'],
  Research: ['self-driving', 'golf']
};

function Card({ p, i, onOpen }: { p: Project; i: number; onOpen: () => void }) {
  const move = (e: React.PointerEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <button
      type="button"
      data-flip-id={p.id}
      onPointerMove={move}
      onPointerEnter={() => sound.tick(i)}
      onClick={onOpen}
      className={`work-card spot panel group flex flex-col p-3 text-left ${i === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}
    >
      <motion.div layoutId={`img-${p.id}`} className="relative overflow-hidden rounded-2xl">
        <img
          src={p.image}
          alt=""
          loading="lazy"
          className={`w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${i === 0 ? 'aspect-[16/10]' : 'aspect-[16/11]'}`}
        />
        <span className="absolute top-3 left-3 rounded-full bg-bg/80 px-2.5 py-1 font-mono text-[11px] text-acc backdrop-blur">
          {String(i + 1).padStart(2, '0')}
        </span>
      </motion.div>
      <div className="flex flex-1 flex-col p-3 pt-4">
        <h3 className={`font-semibold tracking-tight ${i === 0 ? 'text-2xl md:text-3xl' : 'text-xl'}`}>{p.title}</h3>
        {p.note && <p className="mt-1 font-mono text-xs text-acc">{p.note}</p>}
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-mute">{p.text}</p>
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="font-mono text-[11px] text-mute uppercase">{p.tags.join(' · ')}</span>
          <span className="grid size-9 place-items-center rounded-full border border-white/15 transition-colors group-hover:border-acc group-hover:bg-acc group-hover:text-bg">
            +
          </span>
        </div>
      </div>
    </button>
  );
}

export default function Work() {
  const root = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState('All');
  const [open, setOpen] = useState<Project | null>(null);
  const flipState = useRef<Flip.FlipState | null>(null);
  const shown = featured.filter(p => !filters[filter] || filters[filter]!.includes(p.id));

  const choose = (f: string) => {
    if (f === filter) return;
    sound.play('click');
    flipState.current = Flip.getState('.work-card');
    setFilter(f);
  };

  useEffect(() => {
    const state = flipState.current;
    if (!state) return;
    flipState.current = null;
    if (reducedMotion()) return;
    Flip.from(state, {
      targets: '.work-card',
      duration: 0.7,
      ease: 'expo.inOut',
      absolute: true,
      scale: true,
      onEnter: els => gsap.fromTo(els, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.5 }),
      onLeave: els => gsap.to(els, { opacity: 0, scale: 0.9, duration: 0.35 }),
      onComplete: () => ScrollTrigger.refresh()
    });
  }, [filter]);

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null);
    window.addEventListener('keydown', esc);
    window.__lenis?.stop();
    return () => {
      window.removeEventListener('keydown', esc);
      window.__lenis?.start();
    };
  }, [open]);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.from('.work-card', {
        opacity: 0,
        y: 40,
        stagger: 0.07,
        duration: 1,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.work-grid', start: 'top 80%' }
      });
    },
    { scope: root }
  );

  return (
    <section id="work" ref={root} className="py-24 md:py-36">
      <div className="wrap">
        <Heading n="03" label="Selected work">
          Things I’ve <em>built</em>, tested and shipped.
        </Heading>
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {Object.keys(filters).map(f => (
            <button
              key={f}
              type="button"
              aria-pressed={f === filter}
              onClick={() => choose(f)}
              className={`min-h-11 rounded-full border px-4 font-mono text-sm transition-colors ${f === filter ? 'border-acc bg-acc text-bg' : 'border-white/15 text-mute hover:text-ink'}`}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="work-grid grid auto-rows-auto gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {shown.map((p, i) => (
            <Card
              key={p.id}
              p={p}
              i={i}
              onOpen={() => {
                sound.play('open');
                setOpen(p);
              }}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm md:items-center md:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={open.title}
              className="panel max-h-[92svh] w-full max-w-3xl overflow-y-auto rounded-b-none !bg-panel p-4 md:rounded-b-[22px] md:p-6"
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 60, opacity: 0 }}
              transition={{ type: 'spring', bounce: 0.18, duration: 0.6 }}
              onClick={e => e.stopPropagation()}
              data-lenis-prevent
            >
              <motion.div layoutId={`img-${open.id}`} className="overflow-hidden rounded-2xl">
                <img src={open.image} alt="" className="aspect-[16/9] w-full object-cover" />
              </motion.div>
              <div className="p-2 pt-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-3xl font-semibold tracking-tight">{open.title}</h3>
                    {open.note && <p className="mt-1 font-mono text-sm text-acc">{open.note}</p>}
                  </div>
                  <button
                    type="button"
                    autoFocus
                    onClick={() => setOpen(null)}
                    className="grid size-11 shrink-0 place-items-center rounded-full border border-white/15 hover:border-acc"
                    aria-label="Close"
                  >
                    ✕
                  </button>
                </div>
                <p className="mt-4 text-lg leading-relaxed">{open.text}</p>
                <p className="mt-4 font-mono text-xs text-mute uppercase">{open.tags.join(' · ')}</p>
                <ProjectLinks links={open.links} className="mt-5" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
