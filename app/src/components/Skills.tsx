import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, reducedMotion } from '../lib/smooth';
import { skills } from '../data';
import { sound } from '../lib/sound';
import Heading from './Heading';

const groups: [string, string][] = [
  ['languages', 'Languages'],
  ['tools', 'Tools'],
  ['engineering', 'Engineering'],
  ['people', 'People']
];

// A keyboard of skills. Hover or tap a key to light it; press "Run diagnostics"
// to sweep a signal across every key.
export default function Skills() {
  const root = useRef<HTMLElement>(null);
  const [running, setRunning] = useState(false);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.from('.keycap', {
        opacity: 0,
        y: 16,
        duration: 0.6,
        stagger: { each: 0.02, from: 'random' },
        ease: 'back.out(2)',
        scrollTrigger: { trigger: '.keys', start: 'top 80%' }
      });
    },
    { scope: root }
  );

  const sweep = () => {
    if (running) return;
    setRunning(true);
    const keys = gsap.utils.toArray<HTMLElement>('.keycap', root.current);
    keys.forEach((k, i) =>
      gsap.delayedCall(i * 0.035, () => {
        k.classList.add('is-lit');
        if (i % 3 === 0) sound.tick(i / 3);
        gsap.delayedCall(0.28, () => k.classList.remove('is-lit'));
      })
    );
    gsap.delayedCall(keys.length * 0.035 + 0.3, () => setRunning(false));
  };

  return (
    <section id="skills" ref={root} className="py-24 md:py-32">
      <div className="wrap">
        <Heading n="04" label="Toolkit">
          A full stack from <em>logic gates</em> to deep learning.
        </Heading>
        <div className="keys panel space-y-6 p-5 md:p-8">
          {groups.map(([k, label], gi) => (
            <div key={k} className="grid gap-3 md:grid-cols-[150px_1fr] md:items-start">
              <p className="pt-3 font-mono text-xs tracking-wider text-mute uppercase">{label}</p>
              <ul className="flex flex-wrap gap-2.5">
                {skills[k].map((s, i) => (
                  <li key={s}>
                    <button type="button" className="keycap" onPointerEnter={() => sound.tick(gi * 3 + i)}>
                      {s}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
            <p className="font-mono text-xs text-mute">Self-test passes in C++, Python, Java and a lot of coffee.</p>
            <button type="button" className="btn" onClick={sweep} disabled={running}>
              {running ? 'Running…' : 'Run diagnostics'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
