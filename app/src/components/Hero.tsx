import { lazy, Suspense, useRef } from 'react';
import { useDeferredMount } from '../lib/useDeferred';
import { useGSAP } from '@gsap/react';
import { gsap, onAnchorClick, reducedMotion } from '../lib/smooth';
import { profile } from '../data';
import { sound } from '../lib/sound';
import Coin from './Coin';

const IslandScene = lazy(() => import('./IslandScene'));
const first = 'PRESTON'.split('');
const last = 'LEIGH'.split('');

export default function Hero() {
  const show3d = useDeferredMount();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap
        .timeline({ defaults: { ease: 'back.out(2.2)' } })
        .from('.ltr', { yPercent: 120, rotate: () => gsap.utils.random(-25, 25), duration: 0.9, stagger: 0.05 })
        .from('.hero-in', { opacity: 0, y: 20, duration: 0.7, stagger: 0.08, ease: 'expo.out' }, 0.45)
        .from('.press', { scale: 0.6, opacity: 0, duration: 0.7 }, 0.9);
      gsap.to('.press-blink', { opacity: 0.25, repeat: -1, yoyo: true, duration: 0.6, ease: 'steps(1)' });
    },
    { scope: root }
  );

  const hop = (e: React.PointerEvent<HTMLSpanElement>, i: number) => {
    sound.tick(i);
    if (reducedMotion()) return;
    gsap.fromTo(e.currentTarget, { y: 0 }, { y: -26, duration: 0.22, yoyo: true, repeat: 1, ease: 'power2.out' });
  };

  return (
    <section
      id="top"
      ref={root}
      className="relative flex min-h-[100svh] flex-col overflow-hidden pt-24 lg:flex-row lg:items-center"
    >
      <div className="wrap relative z-10">
        <p className="hero-in label">
          <span className="inline-block size-2 animate-pulse rounded-full bg-coral" /> Player 1 · ready
        </p>
        <h1
          className="mt-5 text-[clamp(3.6rem,12.5vw,9.5rem)] leading-[0.85] font-extrabold tracking-[-0.04em]"
          aria-label="Preston Leigh"
        >
          <span className="block overflow-hidden pb-2" aria-hidden="true">
            {first.map((c, i) => (
              <span key={i} className="ltr inline-block cursor-default" onPointerEnter={e => hop(e, i)}>
                {c}
              </span>
            ))}
          </span>
          <span className="block overflow-hidden pb-2 text-coral" aria-hidden="true">
            {last.map((c, i) => (
              <span key={i} className="ltr inline-block cursor-default" onPointerEnter={e => hop(e, i + 7)}>
                {c}
              </span>
            ))}
          </span>
        </h1>
        <dl className="hero-in mt-6 grid max-w-lg grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-lg">
          <dt className="pix text-sm leading-7 text-mute">Class</dt>
          <dd>
            {profile.role}, {profile.company}
          </dd>
          <dt className="pix text-sm leading-7 text-mute">Origin</dt>
          <dd>UW–Stout · CompE + EE, Honors</dd>
          <dt className="pix text-sm leading-7 text-mute">Quest</dt>
          <dd>M.S. in AI, Georgia Tech (from 2027)</dd>
        </dl>
        <div className="press mt-9 flex flex-wrap items-center gap-4">
          <a href="#about" className="gbtn" onClick={e => (sound.play('start'), onAnchorClick(e))}>
            <span className="press-blink">▶</span> Press start
          </a>
          <a href="#work" className="gbtn gbtn--ghost" onClick={onAnchorClick}>
            Skip to projects
          </a>
        </div>
      </div>
      <div className="relative h-[46svh] min-h-[320px] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[52%]">
        {show3d && (
          <Suspense fallback={null}>
            <div className="scene-fade absolute inset-0">
              <IslandScene />
            </div>
          </Suspense>
        )}
        <Coin id="hero" className="right-[12%] bottom-[14%]" />
      </div>
    </section>
  );
}
