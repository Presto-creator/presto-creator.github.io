import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger, reducedMotion } from '../lib/smooth.js';
import { hashTab } from '../lib/hash.js';
import ProjectLinks from './ProjectLinks.jsx';
import { categories, byCategory, nonCodingArchive } from '../data.js';

const keys = Object.keys(categories);

function Row({ p, i, open, onToggle }) {
  const panel = useRef(null);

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
    <li className={`row${open ? ' is-open' : ''}`}>
      <button className="row__head" aria-expanded={open} onClick={onToggle}>
        <span className="mono row__i">{String(i + 1).padStart(2, '0')}</span>
        <span className="row__title">{p.title}</span>
        <span className="mono row__tags">{p.tags.join(' / ')}</span>
        <span className="row__plus" aria-hidden="true" />
      </button>
      <div className="row__panel" ref={panel} style={{ height: 0 }}>
        <div className="row__inner">
          <img src={p.image} alt="" loading="lazy" />
          <div>
            {p.note && <p className="mono work__note">{p.note}</p>}
            <p>{p.text}</p>
            <ProjectLinks links={p.links} />
          </div>
        </div>
      </div>
    </li>
  );
}

export default function Archive() {
  const root = useRef(null);
  const [tab, setTab] = useState(() => hashTab() || 'modern');
  const [open, setOpen] = useState(null);
  const list = byCategory(tab);

  useEffect(() => {
    const onHash = () => hashTab() && setTab(hashTab());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.from('.row', { opacity: 0, y: 24, stagger: 0.04, duration: 0.6, ease: 'power3.out' });
      ScrollTrigger.refresh();
    },
    { scope: root, dependencies: [tab] }
  );

  const pick = k => {
    setTab(k);
    setOpen(null);
  };

  return (
    <section className="archive section" id="archive" ref={root}>
      {keys.map(k => (
        <span key={k} id={k} className="anchor" aria-hidden="true" />
      ))}
      <div className="wrap">
        <p className="eyebrow mono">
          <span>[ 04 ]</span> The full archive
        </p>
        <h2 className="h2">
          Everything I have built. <span className="muted">Open any row for the story.</span>
        </h2>
        <div className="tabs" role="tablist" aria-label="Project groups">
          {keys.map(k => (
            <button
              key={k}
              role="tab"
              aria-selected={tab === k}
              className={`tab${tab === k ? ' is-active' : ''}`}
              onClick={() => pick(k)}
            >
              {categories[k].label}
              <sup className="mono">{byCategory(k).length}</sup>
            </button>
          ))}
        </div>
        <p className="archive__blurb">
          {categories[tab].blurb}
          {tab === 'other' && (
            <>
              {' '}
              <a href={nonCodingArchive} target="_blank" rel="noreferrer">
                All of the PDFs for these projects ↗
              </a>
            </>
          )}
        </p>
        <ol className="rows" role="tabpanel">
          {list.map((p, i) => (
            <Row key={p.id} p={p} i={i} open={open === p.id} onToggle={() => setOpen(o => (o === p.id ? null : p.id))} />
          ))}
        </ol>
      </div>
    </section>
  );
}
