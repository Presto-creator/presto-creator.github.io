import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, reducedMotion } from '../lib/smooth.js';
import ProjectLinks from './ProjectLinks.jsx';
import { featured } from '../data.js';

function tilt(e) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  el.style.setProperty('--rx', `${-y * 8}deg`);
  el.style.setProperty('--ry', `${x * 10}deg`);
  el.style.setProperty('--mx', `${(x + 0.5) * 100}%`);
  el.style.setProperty('--my', `${(y + 0.5) * 100}%`);
}
function untilt(e) {
  e.currentTarget.style.setProperty('--rx', '0deg');
  e.currentTarget.style.setProperty('--ry', '0deg');
}

export default function Bosses() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.utils.toArray('.boss', root.current).forEach((card, i) => {
        gsap.from(card, {
          y: 80,
          scale: 0.85,
          rotate: i % 2 ? 3 : -3,
          opacity: 0,
          duration: 0.9,
          ease: 'back.out(1.5)',
          scrollTrigger: { trigger: card, start: 'top 90%' }
        });
      });
    },
    { scope: root }
  );

  return (
    <section className="bosses section" id="work" ref={root}>
      <div className="wrap">
        <p className="pixel label">
          <span>03</span> Boss levels
        </p>
        <h2 className="h2">
          The <mark>latest &amp; greatest</mark> builds.
        </h2>
        <ol className="bosses__grid">
          {featured.map((p, i) => (
            <li key={p.id} className={`boss${i === 0 ? ' boss--big' : ''}`} onPointerMove={tilt} onPointerLeave={untilt}>
              <div className="boss__media">
                <img src={p.image} alt={`${p.title} preview`} loading="lazy" />
                <span className="pixel boss__lvl">Stage {String(i + 1).padStart(2, '0')}</span>
              </div>
              <div className="boss__body">
                <ul className="boss__tags">
                  {p.tags.map(t => (
                    <li key={t} className="pixel">
                      {t}
                    </li>
                  ))}
                </ul>
                <h3>{p.title}</h3>
                {p.note && <p className="pixel boss__note">{p.note}</p>}
                <p className="boss__text">{p.text}</p>
                <ProjectLinks links={p.links} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
