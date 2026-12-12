import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../lib/smooth.js';
import { timeline } from '../data.js';

// A sticky chapter numeral on the left flips as each chapter on the right
// scrolls into the middle of the screen.
export default function Chapters() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const digits = root.current.querySelector('.chapters__digits');
        const items = gsap.utils.toArray('.chapter', root.current);
        items.forEach((item, i) => {
          gsap.from(item.querySelectorAll('.chapter__when, h3, .chapter__place, .chapter__text'), {
            y: 40,
            opacity: 0,
            stagger: 0.08,
            duration: 1,
            ease: 'expo.out',
            scrollTrigger: { trigger: item, start: 'top 78%' }
          });
          gsap.fromTo(
            item.querySelector('.chapter__rule'),
            { scaleX: 0 },
            { scaleX: 1, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: item, start: 'top 80%' } }
          );
          gsap.timeline({
            scrollTrigger: {
              trigger: item,
              start: 'top 55%',
              end: 'bottom 55%',
              onToggle: self => {
                if (self.isActive) gsap.to(digits, { yPercent: (-100 / items.length) * i, duration: 0.8, ease: 'expo.out' });
              }
            }
          });
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section className="chapters section" id="journey" ref={root}>
      <div className="wrap chapters__grid">
        <div className="chapters__aside">
          <p className="kicker section__label">
            <span>(02)</span> Chapters
          </p>
          <div className="chapters__counter" aria-hidden="true">
            <span className="chapters__window">
              <span className="chapters__digits">
                {timeline.map((_, i) => (
                  <span key={i}>{String(i + 1).padStart(2, '0')}</span>
                ))}
              </span>
            </span>
            <span className="chapters__of">/{String(timeline.length).padStart(2, '0')}</span>
          </div>
          <h2 className="h2">
            A life of <em>building</em> things.
          </h2>
        </div>
        <ol className="chapters__list">
          {timeline.map(t => (
            <li className="chapter" key={t.when + t.title}>
              <span className="chapter__rule" aria-hidden="true" />
              <p className="kicker chapter__when">{t.when}</p>
              <h3>{t.title}</h3>
              <p className="chapter__place serif">{t.place}</p>
              <p className="chapter__text">{t.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
