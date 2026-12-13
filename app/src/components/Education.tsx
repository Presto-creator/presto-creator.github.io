import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, reducedMotion } from '../lib/smooth';
import { honors, profile } from '../data';
import Heading from './Heading';

export default function Education() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.from('.edu-card', {
        opacity: 0,
        y: 20,
        stagger: 0.1,
        duration: 0.9,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.edu-grid', start: 'top 85%' }
      });
    },
    { scope: root }
  );

  return (
    <section id="education" ref={root} className="py-20 md:py-28">
      <div className="wrap">
        <Heading label="Education">Degrees and research</Heading>
        <div className="edu-grid grid gap-4 md:grid-cols-2">
          {profile.education.map(e => (
            <article key={e.school} className="edu-card panel p-6 md:p-7">
              <p className="text-sm font-medium text-acc">{e.when}</p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight md:text-2xl">{e.school}</h3>
              <p className="mt-1 font-medium">{e.degree}</p>
              <p className="mt-2 leading-relaxed text-mute">{e.focus}</p>
            </article>
          ))}
        </div>
        <ul className="edu-card panel mt-4 grid gap-x-8 gap-y-3 p-6 md:grid-cols-2 md:p-7">
          {honors.map(h => (
            <li key={h} className="flex gap-3 leading-relaxed text-ink/85">
              <span className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-acc" />
              {h}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
