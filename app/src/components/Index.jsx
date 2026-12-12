import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger, reducedMotion } from '../lib/smooth.js';
import { hashTab } from '../lib/hash.js';
import ProjectLinks from './ProjectLinks.jsx';
import { categories, byCategory, nonCodingArchive } from '../data.js';

const keys = Object.keys(categories);

function Entry({ p, i, open, onToggle }) {
  const panel = useRef(null);

  useEffect(() => {
    const el = panel.current;
    if (!el) return;
    if (reducedMotion()) {
      el.style.height = open ? 'auto' : '0px';
      return;
    }
    gsap.to(el, { height: open ? 'auto' : 0, duration: 0.7, ease: 'expo.out', onComplete: () => ScrollTrigger.refresh() });
  }, [open]);

  return (
    <li className={`entry${open ? ' is-open' : ''}`}>
      <button className="entry__head" aria-expanded={open} onClick={onToggle}>
        <span className="kicker entry__i">{String(i + 1).padStart(2, '0')}</span>
        <span className="entry__title serif">{p.title}</span>
        <span className="kicker entry__tags">{p.tags.join(', ')}</span>
        <span className="entry__plus" aria-hidden="true" />
      </button>
      <div className="entry__panel" ref={panel} style={{ height: 0 }}>
        <div className="entry__inner">
          <img src={p.image} alt="" loading="lazy" />
          <div>
            {p.note && <p className="kicker slide__note">{p.note}</p>}
            <p>{p.text}</p>
            <ProjectLinks links={p.links} />
          </div>
        </div>
      </div>
    </li>
  );
}

export default function Index() {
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
      gsap.from('.entry', { opacity: 0, y: 26, stagger: 0.04, duration: 0.7, ease: 'power3.out' });
      ScrollTrigger.refresh();
    },
    { scope: root, dependencies: [tab] }
  );

  return (
    <section className="index section" id="archive" ref={root}>
      {keys.map(k => (
        <span key={k} id={k} className="anchor" aria-hidden="true" />
      ))}
      <div className="wrap">
        <p className="kicker section__label">
          <span>(04)</span> Index
        </p>
        <h2 className="h2">
          Every project, <em>from the very first.</em>
        </h2>
        <div className="tabs" role="tablist" aria-label="Project groups">
          {keys.map(k => (
            <button
              key={k}
              role="tab"
              aria-selected={tab === k}
              className={`tab${tab === k ? ' is-active' : ''}`}
              onClick={() => {
                setTab(k);
                setOpen(null);
              }}
            >
              {categories[k].label}
              <sup>{byCategory(k).length}</sup>
            </button>
          ))}
        </div>
        <p className="index__blurb">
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
        <ol className="entries" role="tabpanel">
          {list.map((p, i) => (
            <Entry key={p.id} p={p} i={i} open={open === p.id} onToggle={() => setOpen(o => (o === p.id ? null : p.id))} />
          ))}
        </ol>
      </div>
    </section>
  );
}
