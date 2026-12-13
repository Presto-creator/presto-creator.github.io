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
      <div ref={card} className="panel relative p-3 [transform-style:preserve-3d]">
        <div className="overflow-hidden rounded-2xl [transform:translateZ(40px)]">
          <img src={profile.portrait} alt={profile.portraitAlt} className="aspect-[4/5] w-full object-cover" />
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
        opacity: 0,
        y: 18,
        stagger: 0.1,
        duration: 0.9,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.story', start: 'top 80%' }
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
        <Heading label="About">
          Engineer by training, <em>builder</em> by habit.
        </Heading>
        <div className="grid gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16">
          <div className="mx-auto w-full max-w-sm md:mx-0">
            <Socket />
          </div>
          <div>
            <div className="story space-y-5 text-lg leading-relaxed text-ink/90 md:text-xl">
              {story.map(s => (
                <p key={s}>{s}</p>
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
            <p className="mt-8 font-mono text-sm text-mute">Outside of work: {profile.hobbies.join(' · ')}.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
