import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../lib/smooth.js';
import { timeline } from '../data.js';

// Each chapter of the story is a "world". The cards stick as you scroll and
// the ones behind shrink back, like levels stacking up on a save screen.
export default function Worlds() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const cards = gsap.utils.toArray('.world', root.current);
        cards.forEach((card, i) => {
          if (i < cards.length - 1) {
            gsap.to(card.querySelector('.world__card'), {
              scale: 0.9,
              filter: 'brightness(0.55)',
              ease: 'none',
              scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 20%', scrub: true }
            });
          }
          gsap.from(card.querySelector('.world__badge'), {
            scale: 0,
            rotate: -45,
            duration: 0.7,
            ease: 'back.out(2)',
            scrollTrigger: { trigger: card, start: 'top 75%' }
          });
        });
        gsap.to('.worlds__path i', {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: '.worlds__list', start: 'top 60%', end: 'bottom 60%', scrub: true }
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section className="worlds section" id="journey" ref={root}>
      <div className="wrap">
        <p className="pixel label">
          <span>02</span> World map
        </p>
        <h2 className="h2">
          Six worlds <mark>cleared</mark> so far.
        </h2>
        <p className="lead">From Roblox at twelve to medical tech and AI. Every level unlocked the next one.</p>
        <div className="worlds__wrap">
          <span className="worlds__path" aria-hidden="true">
            <i />
          </span>
          <ol className="worlds__list">
            {timeline.map((t, i) => (
              <li className="world" key={t.when + t.title} style={{ '--i': i }}>
                <article className="world__card">
                  <span className="world__badge pixel">{i === timeline.length - 1 ? 'NEXT' : `${i + 1}-1`}</span>
                  <p className="pixel world__when">
                    World {i + 1} · {t.when}
                  </p>
                  <h3>{t.title}</h3>
                  <p className="world__place">{t.place}</p>
                  <p className="world__text">{t.text}</p>
                  <span className="pixel world__state">{i === timeline.length - 1 ? 'Loading…' : 'Cleared ★'}</span>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
