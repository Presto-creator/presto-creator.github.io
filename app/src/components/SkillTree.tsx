import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, reducedMotion } from '../lib/smooth';
import { skills } from '../data';
import { sound } from '../lib/sound';
import { game } from '../lib/game';
import Heading from './Heading';

const branches: [string, string][] = [
  ['languages', 'Languages'],
  ['tools', 'Tools'],
  ['engineering', 'Engineering'],
  ['people', 'People']
];
const total = branches.reduce((n, [k]) => n + skills[k].length, 0);

// Stage 1-4: a skill tree. Tap nodes to unlock them; unlock every one for a
// small reward.
export default function SkillTree() {
  const root = useRef<HTMLElement>(null);
  const [on, setOn] = useState<Set<string>>(new Set());

  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.from('.node', {
        scale: 0,
        duration: 0.5,
        stagger: { each: 0.025, from: 'start' },
        ease: 'back.out(2.4)',
        scrollTrigger: { trigger: '.tree', start: 'top 80%' }
      });
    },
    { scope: root }
  );

  const toggle = (s: string, i: number) => {
    const next = new Set(on);
    if (next.has(s)) next.delete(s);
    else {
      next.add(s);
      sound.tick(i);
    }
    setOn(next);
    if (next.size === total) game.unlock('skills', 'Maxed out', 'Every skill on the tree unlocked.');
  };

  return (
    <section id="skills" ref={root} className="relative py-24 md:py-32">
      <div className="wrap">
        <Heading stage="1-4" label="Skill tree">
          Unlocked so far. <mark>Tap to light them up.</mark>
        </Heading>
        <div className="tree grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {branches.map(([k, label]) => (
            <div key={k} className="box p-5">
              <p className="pix text-sm text-coral">{label}</p>
              <ul className="relative mt-4 space-y-2.5">
                <span className="absolute top-3 bottom-3 left-[13px] w-0.5 bg-plum-2" aria-hidden="true" />
                {skills[k].map((s, i) => {
                  const lit = on.has(s);
                  return (
                    <li key={s} className="node relative">
                      <button
                        type="button"
                        aria-pressed={lit}
                        onClick={() => toggle(s, i)}
                        className="group flex min-h-11 w-full items-center gap-3 text-left"
                      >
                        <span
                          className={`relative z-10 grid size-7 shrink-0 place-items-center rounded-lg border-2 text-xs transition-all ${lit ? 'scale-110 border-coral bg-coral text-night shadow-[0_0_18px_rgb(255_93_115/.7)]' : 'border-plum-2 bg-deep group-hover:border-coral'}`}
                        >
                          {lit ? '★' : ''}
                        </span>
                        <span className={`transition-colors ${lit ? 'text-ink' : 'text-mute group-hover:text-ink'}`}>
                          {s}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
        <p className="pix mt-6 text-xs text-mute">
          {on.size} / {total} unlocked
        </p>
      </div>
    </section>
  );
}
