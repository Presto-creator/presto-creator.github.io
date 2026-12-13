import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, reducedMotion } from '../lib/smooth';
import { stats, timeline } from '../data';
import Heading from './Heading';

// Work and research only, most recent first. School and early years live in
// Education and About me further down.
const steps = [...timeline].filter(s => s.kind === 'work').reverse();

export default function Experience() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (reducedMotion()) {
        gsap.set('.xp-line-fill', { scaleY: 1 });
        return;
      }
      gsap.fromTo(
        '.xp-line-fill',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: '.xp-list', start: 'top 65%', end: 'bottom 65%', scrub: true }
        }
      );
      gsap.utils.toArray<HTMLElement>('.stat-n').forEach(el => {
        const end = Number(el.dataset.v);
        const o = { v: 0 };
        gsap.to(o, {
          v: end,
          duration: 1.6,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 90%' },
          onUpdate: () => (el.textContent = String(Math.round(o.v)))
        });
      });
      gsap.utils.toArray<HTMLElement>('.xp-item').forEach(el => {
        gsap.from(el.querySelector('.xp-card'), {
          opacity: 0,
          y: 20,
          duration: 0.9,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 82%' }
        });
        gsap.to(el, {
          scrollTrigger: {
            trigger: el,
            start: 'top 65%',
            toggleClass: { targets: el, className: 'is-on' }
          }
        });
      });
    },
    { scope: root }
  );

  return (
    <section id="journey" ref={root} className="py-24 md:py-32">
      <div className="wrap">
        <Heading
          label="Experience"
          intro="Four years at Medtronic across data, release and software engineering, plus published research along the way."
        >
          What I’ve done at work
        </Heading>
        <dl className="mb-12 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {stats.map(s => (
            <div key={s.label} className="panel p-5">
              <dd className="serif text-4xl font-semibold text-acc md:text-5xl">
                {s.prefix}
                <span className="stat-n" data-v={s.value}>
                  {s.value}
                </span>
                {s.suffix}
              </dd>
              <dt className="mt-2 text-sm leading-snug text-mute">{s.label}</dt>
            </div>
          ))}
        </dl>
        <div className="xp-list relative">
          <span className="absolute top-2 bottom-2 left-[7px] w-px bg-ink/15 md:left-[calc(11rem+7px)]" />
          <span className="xp-line-fill absolute top-2 bottom-2 left-[7px] w-px origin-top bg-acc md:left-[calc(11rem+7px)]" />
          <ol className="relative">
            {steps.map(s => (
              <li
                key={s.when + s.title}
                className="xp-item relative grid gap-2 pb-10 pl-10 last:pb-0 md:grid-cols-[11rem_1fr] md:gap-10 md:pl-0"
              >
                <p className="pt-1 text-sm font-medium text-mute md:pr-6 md:text-right">{s.when}</p>
                <span className="xp-dot absolute top-1.5 left-0 size-[15px] rounded-full border-2 border-ink/30 bg-bg md:left-[11rem]" />
                <div className="xp-card panel p-5 md:ml-8 md:p-6">
                  <h3 className="text-xl font-semibold tracking-tight md:text-2xl">{s.place}</h3>
                  <p className="mt-0.5 font-medium text-acc">{s.title}</p>
                  <p className="mt-3 leading-relaxed text-ink/85">{s.text}</p>
                  {s.points && (
                    <ul className="mt-3 space-y-1.5">
                      {s.points.map(pt => (
                        <li key={pt} className="flex gap-2.5 text-sm leading-relaxed text-ink/80">
                          <span className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-acc" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
