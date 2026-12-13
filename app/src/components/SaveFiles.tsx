import { useEffect, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, reducedMotion, ScrollTrigger } from '../lib/smooth';
import { categories, categoryKeys, nonCodingArchive, type Project } from '../data';
import { useArchive } from '../lib/useArchive';
import { sound } from '../lib/sound';
import ProjectLinks from './ProjectLinks';
import Heading from './Heading';
import Coin from './Coin';

function Slot({ p, i, open, onToggle }: { p: Project; i: number; open: boolean; onToggle: () => void }) {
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
      duration: 0.55,
      ease: 'back.out(1.2)',
      onComplete: () => ScrollTrigger.refresh()
    });
  }, [open]);
  return (
    <li className={`slot box min-w-0 !rounded-2xl transition-colors ${open ? '!border-coral' : ''}`}>
      <button
        type="button"
        aria-expanded={open}
        onClick={onToggle}
        className="flex min-h-16 w-full items-center gap-4 p-3 pr-4 text-left"
      >
        <img src={p.image} alt="" loading="lazy" className="size-12 shrink-0 rounded-xl object-cover" />
        <span className="min-w-0 flex-1">
          <span className="pix block text-[0.68rem] text-coral">File {String(i + 1).padStart(2, '0')}</span>
          <span className="block truncate font-semibold md:text-lg">{p.title}</span>
        </span>
        <span
          className={`pix grid size-9 shrink-0 place-items-center rounded-lg bg-plum-2 transition-transform ${open ? 'rotate-90 bg-coral text-night' : ''}`}
        >
          ▶
        </span>
      </button>
      <div ref={panel} className="h-0 overflow-hidden">
        <div className="px-4 pb-5 md:pl-[76px]">
          {p.note && <p className="text-sm text-coral">{p.note}</p>}
          <p className="mt-1 leading-relaxed text-mute">{p.text}</p>
          <p className="pix mt-2 text-xs text-mute">{p.tags.join(' · ')}</p>
          <ProjectLinks links={p.links} className="mt-4" />
        </div>
      </div>
    </li>
  );
}

export default function SaveFiles() {
  const root = useRef<HTMLElement>(null);
  const { tab, setTab, list, open, toggle } = useArchive();

  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.from('.slot', { opacity: 0, y: 20, stagger: 0.04, duration: 0.5, ease: 'back.out(1.5)' });
      ScrollTrigger.refresh();
    },
    { scope: root, dependencies: [tab] }
  );

  return (
    <section id="archive" ref={root} className="relative py-24 md:py-32">
      {categoryKeys.map(k => (
        <span key={k} id={k} className="absolute top-0" aria-hidden="true" />
      ))}
      <Coin id="archive" className="top-28 right-[8%]" />
      <div className="wrap">
        <Heading stage="1-5" label="Save files">
          Every project, <mark>from level one.</mark>
        </Heading>
        <div className="flex flex-wrap gap-3" role="tablist" aria-label="Project groups">
          {categoryKeys.map(k => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={tab === k}
              onClick={() => (sound.play('click'), setTab(k))}
              className={`gbtn !min-h-11 !text-xs ${tab === k ? '' : 'gbtn--ghost'}`}
            >
              {categories[k].short}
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
          <ul className="mt-8 grid gap-3 md:grid-cols-2 md:items-start">
            {list.map((p, i) => (
              <Slot key={p.id} p={p} i={i} open={open === p.id} onToggle={() => (sound.play('click'), toggle(p.id))} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
