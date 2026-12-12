import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, reducedMotion } from '../lib/smooth.js';
import SpotlightCard from '../reactbits/SpotlightCard.jsx';
import ProjectLinks from './ProjectLinks.jsx';
import { featured } from '../data.js';

export default function Work() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.utils.toArray('.work__card', root.current).forEach(card => {
        gsap.from(card, {
          y: 60,
          opacity: 0,
          rotateX: 8,
          transformPerspective: 900,
          duration: 1,
          ease: 'expo.out',
          scrollTrigger: { trigger: card, start: 'top 88%' }
        });
        const img = card.querySelector('img');
        gsap.fromTo(
          img,
          { yPercent: -8, scale: 1.12 },
          {
            yPercent: 8,
            scale: 1.12,
            ease: 'none',
            scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true }
          }
        );
      });
    },
    { scope: root }
  );

  return (
    <section className="work section" id="work" ref={root}>
      <div className="wrap">
        <p className="eyebrow mono">
          <span>[ 03 ]</span> The latest and greatest
        </p>
        <h2 className="h2">
          Selected work. <span className="muted">Research, games, simulators and hardware.</span>
        </h2>
        <div className="work__grid">
          {featured.map((p, i) => (
            <SpotlightCard
              key={p.id}
              className={`work__card work__card--${i < 2 ? 'wide' : 'std'}`}
              spotlightColor="rgba(200, 255, 61, 0.22)"
              spotlightSize={320}
              borderGlow={0.8}
              grain={0.05}
            >
              <article>
                <div className="work__media">
                  <img src={p.image} alt={`${p.title} preview`} loading="lazy" />
                  <span className="mono work__index">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <div className="work__body">
                  <ul className="tags mono">
                    {p.tags.map(t => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <h3>{p.title}</h3>
                  {p.note && <p className="mono work__note">{p.note}</p>}
                  <p className="work__text">{p.text}</p>
                  <ProjectLinks links={p.links} />
                </div>
              </article>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
