import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../lib/smooth.js';
import { timeline } from '../data.js';

// Desktop: the section pins and the timeline slides sideways along a circuit
// trace, lighting each node as it passes. Phone: a vertical trace fills in.
export default function Journey() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
        const track = root.current.querySelector('.journey__track');
        const distance = () => track.scrollWidth - window.innerWidth + 64;
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current.querySelector('.journey__pin'),
            pin: true,
            start: 'top top',
            end: () => `+=${distance()}`,
            scrub: 0.6,
            invalidateOnRefresh: true
          }
        });
        tl.to(track, { x: () => -distance(), ease: 'none' }, 0);
        tl.fromTo('.journey__trace-live', { scaleX: 0 }, { scaleX: 1, ease: 'none' }, 0);
        gsap.utils.toArray('.stop', root.current).forEach((stop, i, all) => {
          tl.to(stop, { '--lit': 1, duration: 0.05 }, (i / all.length) * 0.92);
        });
      });
      mm.add('(max-width: 899px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.journey__trace-live',
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: { trigger: '.journey__track', start: 'top 70%', end: 'bottom 60%', scrub: true }
          }
        );
        gsap.utils.toArray('.stop', root.current).forEach(stop => {
          gsap.to(stop, {
            '--lit': 1,
            scrollTrigger: { trigger: stop, start: 'top 65%', toggleActions: 'play none none reverse' }
          });
          gsap.from(stop.querySelector('.stop__card'), {
            x: 30,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: { trigger: stop, start: 'top 85%' }
          });
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section className="journey section" id="journey" ref={root}>
      <div className="journey__pin">
        <div className="wrap journey__head">
          <p className="eyebrow mono">
            <span>[ 02 ]</span> The signal path
          </p>
          <h2 className="h2">
            From Roblox scripts <span className="muted">to medical software to AI.</span>
          </h2>
        </div>
        <div className="journey__viewport">
          <ol className="journey__track">
            <span className="journey__trace" aria-hidden="true">
              <span className="journey__trace-live" />
            </span>
            {timeline.map((t, i) => (
              <li className="stop" key={t.when + t.title}>
                <span className="stop__node" aria-hidden="true" />
                <div className="stop__card">
                  <p className="mono stop__when">
                    <span>{String(i + 1).padStart(2, '0')}</span> {t.when}
                  </p>
                  <h3>{t.title}</h3>
                  <p className="stop__place">{t.place}</p>
                  <p className="stop__text">{t.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
