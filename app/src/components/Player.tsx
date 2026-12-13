import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, reducedMotion, ScrollTrigger } from '../lib/smooth';
import { profile, stats, story } from '../data';
import { sound } from '../lib/sound';
import { game } from '../lib/game';
import Heading from './Heading';
import Coin from './Coin';

// Stage 1-1: the character screen. The story plays as an RPG dialogue box,
// typed out a line at a time; press Next (or the box) to continue.
function Dialogue() {
  const [line, setLine] = useState(0);
  const [shown, setShown] = useState(reducedMotion() ? story[0] : '');
  const [started, setStarted] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const full = story[line];
  const done = shown.length >= full.length;

  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger: box.current,
      start: 'top 85%',
      once: true,
      onEnter: () => setStarted(true)
    });
    return () => st.kill();
  }, []);

  useEffect(() => {
    if (!started) return;
    if (reducedMotion()) {
      setShown(full);
      return;
    }
    setShown('');
    let i = 0;
    const id = window.setInterval(() => {
      i += 2;
      setShown(full.slice(0, i));
      if (i % 8 === 0) sound.tick(i / 8);
      if (i >= full.length) window.clearInterval(id);
    }, 22);
    return () => window.clearInterval(id);
  }, [line, full, started]);

  const next = () => {
    if (!done) return setShown(full);
    sound.play('click');
    if (line === story.length - 1) game.unlock('lore', 'Lore master', 'You read the whole backstory.');
    setLine(l => (l + 1) % story.length);
  };

  return (
    <div ref={box} className="box relative p-5 md:p-7">
      <p className="pix absolute -top-3.5 left-5 rounded-md bg-coral px-2 py-0.5 text-xs text-night">Preston</p>
      <button
        type="button"
        onClick={next}
        className="block min-h-[9.5rem] w-full text-left text-xl leading-relaxed md:min-h-[8rem] md:text-2xl"
        aria-live="polite"
      >
        {shown}
        <span className="sr-only">{full.slice(shown.length)}</span>
      </button>
      <div className="mt-4 flex items-center justify-between">
        <span className="pix text-xs text-mute">
          {line + 1} / {story.length}
        </span>
        <button type="button" onClick={next} className="gbtn !min-h-11 !px-4 !text-sm">
          {done ? (line === story.length - 1 ? 'Again ↺' : 'Next ▶') : 'Skip ▶▶'}
        </button>
      </div>
    </div>
  );
}

export default function Player() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.from('.pcard', {
        rotateY: -40,
        opacity: 0,
        duration: 1.2,
        ease: 'expo.out',
        transformPerspective: 1000,
        scrollTrigger: { trigger: '.pcard', start: 'top 80%' }
      });
      gsap.from('.badge', {
        scale: 0,
        rotate: -20,
        duration: 0.6,
        stagger: 0.08,
        ease: 'back.out(2.5)',
        scrollTrigger: { trigger: '.badges', start: 'top 88%' }
      });
    },
    { scope: root }
  );

  return (
    <section id="about" ref={root} className="relative py-24 md:py-32">
      <div className="wrap">
        <Heading stage="1-1" label="Player select">
          Meet the <mark>player.</mark>
        </Heading>
        <div className="grid gap-8 lg:grid-cols-[360px_1fr] lg:gap-12">
          <div className="pcard box relative overflow-hidden p-4">
            <Coin id="player" className="top-6 right-6" />
            <div className="overflow-hidden rounded-2xl bg-plum-2">
              <img
                src={profile.portrait}
                alt={profile.portraitAlt}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover [image-rendering:auto]"
              />
            </div>
            <div className="mt-4 flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold">{profile.name}</p>
                <p className="pix text-xs text-coral">Engineer · {profile.location}</p>
              </div>
              <span className="pix rounded-lg bg-plum-2 px-2 py-1 text-xs">P1</span>
            </div>
            <ul className="mt-4 space-y-2 text-sm">
              {profile.education.map(e => (
                <li key={e.school} className="rounded-xl bg-deep/60 px-3 py-2">
                  <span className="block font-semibold">{e.short}</span>
                  <span className="text-mute">
                    {e.degree} · {e.when}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-8">
            <Dialogue />
            <dl className="badges grid grid-cols-2 gap-4 md:grid-cols-4">
              {stats.map(s => (
                <div key={s.label} className="badge box flex flex-col-reverse items-center p-4 text-center">
                  <dt className="mt-1 text-xs leading-snug text-mute">{s.label}</dt>
                  <dd className="pix text-3xl text-coral">{s.value}</dd>
                </div>
              ))}
            </dl>
            <p className="text-mute">
              <span className="pix text-xs text-coral">Side quests ·</span> {profile.hobbies.join(', ')}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
