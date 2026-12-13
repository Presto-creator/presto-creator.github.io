import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, reducedMotion } from '../lib/smooth';
import { profile, stats, story } from '../data';
import Heading from './Heading';

function Socket() {
  const card = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || reducedMotion()) return;
    const r = card.current!.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(card.current, { rotateY: x * 14, rotateX: -y * 14, duration: 0.6, ease: 'power3.out' });
  };
  const leave = () => gsap.to(card.current, { rotateX: 0, rotateY: 0, duration: 0.9, ease: 'elastic.out(1,0.5)' });
  return (
    <div className="[perspective:1000px]" onPointerMove={move} onPointerLeave={leave}>
      <div ref={card} className="socket panel relative p-5 [transform-style:preserve-3d]">
        {['top-2 left-2', 'top-2 right-2', 'bottom-2 left-2', 'bottom-2 right-2'].map(p => (
          <span key={p} className={`absolute ${p} size-2 rounded-full bg-acc/70`} />
        ))}
        <div className="overflow-hidden rounded-2xl [transform:translateZ(40px)]">
          <img
            src={profile.portrait}
            alt={profile.portraitAlt}
            className="aspect-[4/5] w-full object-cover grayscale-[35%] contrast-110"
          />
        </div>
        <div className="mt-4 flex items-center justify-between font-mono text-xs text-mute [transform:translateZ(24px)]">
          <span>U1 · PRESTON_LEIGH</span>
          <span className="text-acc">REV 2026</span>
        </div>
      </div>
    </div>
  );
}

export default function About() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.from('.story p', {
        opacity: 0.3,
        y: 18,
        stagger: 0.12,
        ease: 'none',
        scrollTrigger: { trigger: '.story', start: 'top 80%', end: 'bottom 55%', scrub: true }
      });
      gsap.utils.toArray<HTMLElement>('.stat-n').forEach(el => {
        const end = Number(el.dataset.v);
        const plain = el.dataset.plain === '1';
        const o = { v: plain ? end - 8 : 0 };
        gsap.to(o, {
          v: end,
          duration: 1.6,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 90%' },
          onUpdate: () => (el.textContent = String(Math.round(o.v)))
        });
      });
    },
    { scope: root }
  );

  return (
    <section id="about" ref={root} className="py-24 md:py-36">
      <div className="wrap">
        <Heading n="01" label="About">
          Curious since the first <em>screwdriver</em> and the first line of code.
        </Heading>
        <div className="grid gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16">
          <div className="mx-auto w-full max-w-sm md:mx-0">
            <Socket />
          </div>
          <div>
            <div className="story space-y-5 text-xl leading-relaxed md:text-2xl">
              {story.map(s => (
                <p key={s}>{s}</p>
              ))}
            </div>
            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              {profile.education.map(e => (
                <div key={e.school} className="panel p-5">
                  <p className="font-mono text-xs text-acc uppercase">{e.when}</p>
                  <p className="mt-2 text-lg font-medium">{e.short}</p>
                  <p className="text-sm text-mute">{e.degree}</p>
                  <p className="mt-1 text-sm text-mute">{e.focus}</p>
                </div>
              ))}
            </div>
            <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 lg:grid-cols-4">
              {stats.map(s => (
                <div key={s.label} className="bg-bg p-5">
                  <dt className="text-xs text-mute">{s.label}</dt>
                  <dd className="mt-2 font-mono text-4xl text-acc">
                    <span className="stat-n" data-v={s.value} data-plain={s.plain ? '1' : '0'}>
                      {s.value}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 font-mono text-sm text-mute">Off the clock: {profile.hobbies.join(' · ')}.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
