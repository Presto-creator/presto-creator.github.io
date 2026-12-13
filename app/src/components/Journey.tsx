import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, reducedMotion } from '../lib/smooth';
import { timeline } from '../data';
import Heading from './Heading';

// Sheet 03: a section view of the career. A plotter pen draws the centre line
// as you scroll, and each chapter's leader line is drawn out to its note.
export default function Journey() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (reducedMotion()) return;
      const st = { trigger: '.jr-list', start: 'top 60%', end: 'bottom 60%', scrub: 0.5 };
      gsap.fromTo('.jr-line', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: st });
      gsap.fromTo('.jr-pen', { top: '0%' }, { top: '100%', ease: 'none', scrollTrigger: st });
      gsap.utils.toArray<HTMLElement>('.jr-item').forEach(el => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 72%' } });
        tl.from(el.querySelector('.jr-lead'), { scaleX: 0, duration: 0.7, ease: 'expo.out' })
          .from(el.querySelector('.jr-dot'), { scale: 0, duration: 0.5, ease: 'back.out(3)' }, 0)
          .from(el.querySelector('.jr-card'), { opacity: 0, y: 26, duration: 0.9, ease: 'expo.out' }, 0.15);
      });
    },
    { scope: root }
  );

  return (
    <section id="journey" ref={root} className="grid-paper border-y border-rule py-24 md:py-36">
      <div className="wrap">
        <Heading sheet="03" label="Section view" icon="pulse">
          The path so far, <i>drawn to scale.</i>
        </Heading>
        <ol className="jr-list relative">
          <span className="absolute top-0 bottom-0 left-[11px] w-px bg-rule md:left-1/2" aria-hidden="true" />
          <span
            className="jr-line absolute top-0 bottom-0 left-[11px] w-[2px] origin-top bg-blue md:left-1/2 md:-ml-px"
            aria-hidden="true"
          />
          <span
            className="jr-pen absolute left-[11px] z-10 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-blue bg-paper md:left-1/2"
            aria-hidden="true"
          />
          {timeline.map((t, i) => {
            const right = i % 2 === 1;
            return (
              <li key={t.when + t.title} className="jr-item relative grid pb-14 pl-10 last:pb-0 md:grid-cols-2 md:pl-0">
                <span
                  className="jr-dot absolute top-6 left-[11px] size-2.5 -translate-x-1/2 rounded-full bg-blue md:left-1/2"
                  aria-hidden="true"
                />
                <span
                  className={`jr-lead absolute top-[29px] hidden h-px w-[6%] bg-blue md:block ${right ? 'left-1/2 origin-left' : 'right-1/2 origin-right'}`}
                  aria-hidden="true"
                />
                <div className={`jr-card sheet p-6 md:p-7 ${right ? 'md:col-start-2 md:ml-[6%]' : 'md:mr-[6%]'}`}>
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="font-mono text-sm text-blue">{t.when}</p>
                    <p className="tag">Ref. {String(i + 1).padStart(2, '0')}</p>
                  </div>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">{t.title}</h3>
                  <p className="text-mute">{t.place}</p>
                  <p className="mt-3 leading-relaxed">{t.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
