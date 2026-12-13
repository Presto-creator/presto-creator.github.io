import { useEffect, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, reducedMotion, ScrollTrigger } from '../lib/smooth';
import { categories, categoryKeys, nonCodingArchive, type Project } from '../data';
import { useArchive } from '../lib/useArchive';
import { sound } from '../lib/sound';
import ProjectLinks from './ProjectLinks';
import Heading from './Heading';

function Row({ p, i, open, onToggle }: { p: Project; i: number; open: boolean; onToggle: () => void }) {
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = panel.current;
    if (!el) return;
    if (reducedMotion()) {
      el.style.height = open ? 'auto' : '0px';
      return;
    }
    gsap.to(el, {
      height: open ? 'auto' : 0,
      duration: 0.6,
      ease: 'expo.out',
      onComplete: () => ScrollTrigger.refresh()
    });
  }, [open]);

  return (
    <li className="arc-row border-b border-white/10">
      <button
        type="button"
        aria-expanded={open}
        onClick={onToggle}
        className="group grid min-h-16 w-full grid-cols-[2.5rem_1fr_auto] items-center gap-3 py-4 text-left md:grid-cols-[3.5rem_1fr_16rem_auto]"
      >
        <span className="font-mono text-xs text-mute">{String(i + 1).padStart(2, '0')}</span>
        <span className="text-lg font-medium transition-colors group-hover:text-acc md:text-xl">{p.title}</span>
        <span className="hidden font-mono text-xs text-mute md:block">{p.tags.join(' · ')}</span>
        <span
          className={`grid size-9 place-items-center rounded-full border border-white/15 transition-transform duration-500 ${open ? 'rotate-45 border-acc text-acc' : ''}`}
        >
          +
        </span>
      </button>
      <div ref={panel} className="h-0 overflow-hidden">
        <div className="grid gap-5 pb-6 md:grid-cols-[3.5rem_220px_1fr]">
          <span className="hidden md:block" />
          <img src={p.image} alt="" loading="lazy" className="aspect-[4/3] w-full max-w-xs rounded-xl object-cover" />
          <div>
            {p.note && <p className="font-mono text-xs text-acc">{p.note}</p>}
            <p className="mt-1 leading-relaxed text-ink/90">{p.text}</p>
            <ProjectLinks links={p.links} className="mt-4" />
          </div>
        </div>
      </div>
    </li>
  );
}

export default function Archive() {
  const root = useRef<HTMLElement>(null);
  const { tab, setTab, list, open, toggle } = useArchive();

  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.from('.arc-row', { opacity: 0, y: 18, stagger: 0.035, duration: 0.6, ease: 'power3.out' });
      ScrollTrigger.refresh();
    },
    { scope: root, dependencies: [tab] }
  );

  return (
    <section id="archive" ref={root} className="relative py-24 md:py-32">
      {categoryKeys.map(k => (
        <span key={k} id={k} className="absolute top-0" aria-hidden="true" />
      ))}
      <div className="wrap">
        <Heading n="05" label="Archive">
          Every project, <em>first commit</em> to latest.
        </Heading>
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Project groups">
          {categoryKeys.map(k => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={tab === k}
              onClick={() => {
                sound.play('click');
                setTab(k);
              }}
              className={`min-h-11 rounded-full border px-4 text-sm transition-colors ${tab === k ? 'border-acc bg-acc text-bg' : 'border-white/15 text-mute hover:text-ink'}`}
            >
              {categories[k].label}
            </button>
          ))}
        </div>
        <p className="mt-6 max-w-3xl leading-relaxed text-mute">{categories[tab].blurb}</p>
        {tab === 'other' && (
          <a className="plink mt-4" href={nonCodingArchive} target="_blank" rel="noreferrer">
            All non-coding files on GitHub ↗
          </a>
        )}
        <div role="tabpanel">
          <ul className="mt-8 border-t border-white/10">
            {list.map((p, i) => (
              <Row key={p.id} p={p} i={i} open={open === p.id} onToggle={() => (sound.play('click'), toggle(p.id))} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
