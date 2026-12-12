import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger, reducedMotion } from '../lib/smooth.js';
import PixelCard from '../reactbits/PixelCard.jsx';
import Counter from '../reactbits/Counter.jsx';
import { profile, story, stats } from '../data.js';

function Stat({ s }) {
  const ref = useRef(null);
  const [value, setValue] = useState(reducedMotion() ? s.value : s.plain ? 2000 : 0);

  useGSAP(() => {
    if (reducedMotion()) return;
    ScrollTrigger.create({ trigger: ref.current, start: 'top 90%', once: true, onEnter: () => setValue(s.value) });
  });

  return (
    <div className="stat" ref={ref}>
      <Counter value={value} fontSize={56} fontWeight={800} duration={1.2} format={s.plain ? { useGrouping: false } : undefined} />
      <span className="pixel">{s.label}</span>
    </div>
  );
}

export default function Player() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.from('.sheet__row', {
        x: -30,
        opacity: 0,
        stagger: 0.07,
        duration: 0.6,
        ease: 'back.out(1.6)',
        scrollTrigger: { trigger: '.sheet', start: 'top 80%' }
      });
      gsap.from('.player__card', {
        rotate: -6,
        y: 60,
        opacity: 0,
        duration: 1,
        ease: 'back.out(1.4)',
        scrollTrigger: { trigger: '.player__card', start: 'top 85%' }
      });
      gsap.from('.player__story p', {
        y: 24,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.player__story', start: 'top 85%' }
      });
    },
    { scope: root }
  );

  const rows = [
    ['Class', 'Software Engineer II'],
    ['Guild', 'Medtronic, since 2022'],
    ['Training', 'UW–Stout · Computer & Electrical Engineering, Honors'],
    ['Next quest', 'Georgia Tech OMSCS · AI specialization'],
    ['Side quests', profile.hobbies.slice(2).join(', ')]
  ];

  return (
    <section className="player section" id="about" ref={root}>
      <div className="wrap">
        <p className="pixel label">
          <span>01</span> Character select
        </p>
        <h2 className="h2">
          Meet the <mark>player</mark>.
        </h2>
        <div className="player__grid">
          <PixelCard glowColor="#ffd23f" colors={['#ffd23f', '#ffb000', '#fff3b0']} className="player__card" radius={28} gap={6} speed={40}>
            <img src={profile.portrait} alt={profile.portraitAlt} />
            <span className="player__tag pixel">P1 · Preston</span>
          </PixelCard>
          <div className="sheet">
            {rows.map(([k, v]) => (
              <div className="sheet__row" key={k}>
                <span className="pixel">{k}</span>
                <b>{v}</b>
              </div>
            ))}
          </div>
        </div>
        <div className="player__story">
          {story.map(p => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="stats">
          {stats.map(s => (
            <Stat key={s.label} s={s} />
          ))}
        </div>
      </div>
    </section>
  );
}
