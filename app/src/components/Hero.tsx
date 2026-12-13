import { lazy, Suspense, useRef } from 'react';
import { useDeferredMount } from '../lib/useDeferred';
import { useGSAP } from '@gsap/react';
import { SplitText } from 'gsap/SplitText';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import { gsap, onAnchorClick, reducedMotion } from '../lib/smooth';
import { profile } from '../data';
import { sound } from '../lib/sound';

gsap.registerPlugin(SplitText, ScrambleTextPlugin);
const ChipScene = lazy(() => import('./ChipScene'));

const roles = [
  'Software Engineer II at Medtronic',
  'Computer & Electrical Engineer',
  'AI grad student at Georgia Tech',
  'Hackathon organizer & mentor'
];

export default function Hero() {
  const show3d = useDeferredMount();
  const root = useRef<HTMLElement>(null);
  const role = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      const split = SplitText.create('.hero-name', { type: 'chars', mask: 'chars', charsClass: 'split-mask' });
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
      tl.from('.hero-kicker', { opacity: 0, y: 12, duration: 0.8 })
        .from(split.chars, { yPercent: 110, duration: 1.2, stagger: 0.035 }, 0.1)
        .from('.hero-sub > *', { opacity: 0, y: 18, duration: 0.9, stagger: 0.08 }, 0.6)
        .from('.hero-meta > *', { opacity: 0, y: 10, duration: 0.8, stagger: 0.06 }, 0.9);

      const cycle = gsap.timeline({ repeat: -1, delay: 2.2 });
      roles.forEach((_, k) => {
        cycle
          .to(role.current, {
            duration: 1.1,
            scrambleText: { text: roles[(k + 1) % roles.length], chars: '01<>/_#', speed: 0.6 }
          })
          .to({}, { duration: 2.2 });
      });

      gsap.to('.hero-copy', {
        yPercent: -18,
        opacity: 0.2,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true }
      });
    },
    { scope: root }
  );

  return (
    <section
      id="top"
      ref={root}
      className="relative flex min-h-[100svh] items-end overflow-hidden pt-28 pb-14 md:items-center"
    >
      <div className="absolute inset-0 md:left-[38%]">
        {show3d && (
          <Suspense fallback={null}>
            <div className="scene-fade absolute inset-0">
              <ChipScene />
            </div>
          </Suspense>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg via-bg/30 to-transparent md:bg-gradient-to-r md:from-bg md:via-transparent" />
      </div>
      <div className="hero-copy wrap relative">
        <p className="hero-kicker kicker">
          <span className="inline-block size-2 animate-pulse rounded-full bg-acc" /> <b>online</b> · {profile.location}{' '}
          · open to interesting problems
        </p>
        <h1 className="hero-name mt-5 text-[clamp(3.4rem,13vw,10.5rem)] leading-[0.86] font-semibold tracking-[-0.05em]">
          Preston
          <br />
          Leigh<span className="text-acc">.</span>
        </h1>
        <div className="hero-sub mt-6 max-w-xl">
          <p className="font-mono text-sm text-acc md:text-base">
            &gt; <span ref={role}>{roles[0]}</span>
            <span
              className="ml-0.5 inline-block h-[1.05em] w-[0.55em] translate-y-[2px] animate-pulse bg-acc"
              aria-hidden="true"
            />
          </p>
          <p className="mt-4 text-lg leading-relaxed text-mute md:text-xl">
            Honors computer &amp; electrical engineer from UW–Stout. I build software for medical technology, and I’m
            about to start a master’s in AI at Georgia Tech.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a className="btn btn--solid" href="#work" onClick={e => (sound.play('open'), onAnchorClick(e))}>
              See the work <span aria-hidden="true">↓</span>
            </a>
            <a className="btn" href="#contact" onClick={onAnchorClick}>
              Get in touch
            </a>
          </div>
        </div>
        <ul className="hero-meta mt-10 flex flex-wrap gap-x-8 gap-y-3 font-mono text-xs tracking-wider text-mute uppercase">
          <li>B.S. CompE + EE · Honors</li>
          <li>M.S. CS · AI · Georgia Tech, 2027</li>
          <li>Medtronic · since 2022</li>
        </ul>
      </div>
    </section>
  );
}
