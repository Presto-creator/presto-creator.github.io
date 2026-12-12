import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, reducedMotion } from '../lib/smooth.js';
import { skills } from '../data.js';

const groups = [
  ['Languages', skills.languages],
  ['Tools', skills.tools],
  ['Engineering', skills.engineering],
  ['Team', skills.people]
];

export default function Inventory() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.utils.toArray('.slots', root.current).forEach(g => {
        gsap.from(g.children, {
          scale: 0,
          opacity: 0,
          stagger: { each: 0.035, from: 'random' },
          duration: 0.5,
          ease: 'back.out(2.2)',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: g, start: 'top 88%' }
        });
      });
    },
    { scope: root }
  );

  return (
    <section className="inventory section" aria-labelledby="inv-title" ref={root}>
      <div className="wrap">
        <p className="pixel label">
          <span>04</span> Inventory
        </p>
        <h2 className="h2" id="inv-title">
          Skills <mark>equipped</mark>.
        </h2>
        <div className="inventory__groups">
          {groups.map(([name, list]) => (
            <div className="inventory__group" key={name}>
              <p className="pixel inventory__name">
                {name} <span>{list.length}</span>
              </p>
              <ul className="slots">
                {list.map(s => (
                  <li key={s} className="slot">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
