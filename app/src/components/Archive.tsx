import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { AnimatePresence, motion } from 'motion/react';
import { gsap, reducedMotion, ScrollTrigger } from '../lib/smooth';
import { categories, categoryKeys, nonCodingArchive, type Project } from '../data';
import { useArchive } from '../lib/useArchive';
import { sound } from '../lib/sound';
import ProjectLinks from './ProjectLinks';
import Heading from './Heading';

// Sheet 05: every project as a bill of materials. Opening a row grows its
// thumbnail into a detail sheet (Motion shared-layout animation).
export default function Archive() {
  const root = useRef<HTMLElement>(null);
  const { tab, setTab, list } = useArchive();
  const [sel, setSel] = useState<Project | null>(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.from('.bom-row', { opacity: 0, x: -14, stagger: 0.03, duration: 0.5, ease: 'power3.out' });
      ScrollTrigger.refresh();
    },
    { scope: root, dependencies: [tab] }
  );

  useEffect(() => {
    if (!sel) return;
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setSel(null);
    window.addEventListener('keydown', esc);
    window.__lenis?.stop();
    return () => {
      window.removeEventListener('keydown', esc);
      window.__lenis?.start();
    };
  }, [sel]);

  return (
    <section id="archive" ref={root} className="relative py-24 md:py-36">
      {categoryKeys.map(k => (
        <span key={k} id={k} className="absolute top-0" aria-hidden="true" />
      ))}
      <div className="wrap">
        <Heading sheet="05" label="Bill of materials" icon="neuron">
          The full archive, <i>every part listed.</i>
        </Heading>
        <div className="flex gap-1 overflow-x-auto border-b border-rule" role="tablist" aria-label="Project groups">
          {categoryKeys.map(k => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={tab === k}
              onClick={() => (sound.play('click'), setTab(k))}
              className={`relative min-h-12 shrink-0 px-4 text-sm font-medium transition-colors ${tab === k ? 'text-blue' : 'text-mute hover:text-ink'}`}
            >
              {categories[k].label}
              {tab === k && (
                <motion.span layoutId="bom-tab" className="absolute inset-x-2 -bottom-px h-[2px] bg-blue" />
              )}
            </button>
          ))}
        </div>
        <p className="mt-6 max-w-3xl leading-relaxed text-mute">{categories[tab].blurb}</p>
        {tab === 'other' && (
          <a className="plink mt-4" href={nonCodingArchive} target="_blank" rel="noreferrer">
            All non-coding files on GitHub ↗
          </a>
        )}

        <div className="sheet mt-8 overflow-hidden" role="tabpanel">
          <div className="tag hidden grid-cols-[4rem_4.5rem_1fr_16rem_6rem] gap-4 border-b border-rule px-5 py-3 md:grid">
            <span>Item</span>
            <span />
            <span>Part</span>
            <span>Material</span>
            <span className="text-right">Docs</span>
          </div>
          <ul>
            {list.map((p, i) => (
              <li key={p.id} className="bom-row border-b border-rule last:border-0">
                <button
                  type="button"
                  onClick={() => (sound.play('open'), setSel(p))}
                  className="grid w-full grid-cols-[3.5rem_1fr_auto] items-center gap-4 px-4 py-3 text-left transition-colors hover:bg-blue-soft/60 md:grid-cols-[4rem_4.5rem_1fr_16rem_6rem] md:px-5"
                >
                  <span className="font-mono text-sm text-mute max-md:hidden">{String(i + 1).padStart(3, '0')}</span>
                  <motion.span layoutId={`bom-${p.id}`} className="block overflow-hidden rounded-lg">
                    <img src={p.image} alt="" loading="lazy" className="aspect-square w-14 object-cover" />
                  </motion.span>
                  <span>
                    <span className="block font-medium">{p.title}</span>
                    {p.note && <span className="block text-sm text-mute">{p.note}</span>}
                  </span>
                  <span className="tag max-md:hidden">{p.tags.join(' / ')}</span>
                  <span className="text-right font-mono text-sm text-blue">
                    {p.links.length ? `${p.links.length} ↗` : '—'}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <AnimatePresence>
        {sel && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-end justify-center bg-ink/40 backdrop-blur-sm md:items-center md:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSel(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={sel.title}
              className="sheet max-h-[92svh] w-full max-w-2xl overflow-y-auto rounded-b-none p-4 md:rounded-b-[20px] md:p-6"
              initial={{ y: 40 }}
              animate={{ y: 0 }}
              exit={{ y: 40 }}
              onClick={e => e.stopPropagation()}
              data-lenis-prevent
            >
              <motion.div layoutId={`bom-${sel.id}`} className="overflow-hidden rounded-xl">
                <img src={sel.image} alt="" className="aspect-[16/9] w-full object-cover" />
              </motion.div>
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <p className="tag !text-blue">{categories[sel.category].label}</p>
                  <h3 className="mt-1 text-3xl font-semibold tracking-tight">{sel.title}</h3>
                  {sel.note && <p className="text-mute">{sel.note}</p>}
                </div>
                <button
                  type="button"
                  autoFocus
                  onClick={() => setSel(null)}
                  className="grid size-11 shrink-0 place-items-center rounded-full border border-rule hover:border-ink"
                  aria-label="Close"
                >
                  ✕
                </button>
              </div>
              <p className="mt-4 text-lg leading-relaxed">{sel.text}</p>
              <p className="tag mt-4">{sel.tags.join(' / ')}</p>
              <ProjectLinks links={sel.links} className="mt-5" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
