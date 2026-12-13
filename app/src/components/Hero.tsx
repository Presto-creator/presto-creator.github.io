import { lazy, Suspense, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { SplitText } from 'gsap/SplitText';
import { gsap, onAnchorClick, reducedMotion } from '../lib/smooth';
import { useDeferredMount } from '../lib/useDeferred';
import { profile } from '../data';

gsap.registerPlugin(SplitText);
const ChipScene = lazy(() => import('./ChipScene'));

// The four facts a recruiter should take away in the first five seconds.
const highlights = [
  { k: 'Now', v: 'Software Engineer 2', d: 'Medtronic · 4+ years' },
  { k: 'Research', v: 'IEEE UEMCON 2022', d: 'Deep learning paper' },
  { k: 'Degree', v: 'B.S. CompE + EE, Honors', d: 'UW–Stout · GPA 3.82' },
  { k: 'Next', v: 'M.S. CS, AI focus', d: 'Georgia Tech · Jan 2027' }
];

export default function Hero() {
  const show3d = useDeferredMount();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      const split = SplitText.create('.hero-name', { type: 'chars', mask: 'chars', charsClass: 'split-mask' });
      gsap
        .timeline({ defaults: { ease: 'expo.out' } })
        .from('.hero-kicker', { opacity: 0, y: 12, duration: 0.8 })
        .from(split.chars, { yPercent: 110, duration: 1.2, stagger: 0.035 }, 0.1)
        .from('.hero-sub > *', { opacity: 0, y: 18, duration: 0.9, stagger: 0.08 }, 0.55)
        .from('.hl', { opacity: 0, y: 24, duration: 0.9, stagger: 0.07 }, 0.8);
      gsap.to('.hero-copy', {
        yPercent: -12,
        opacity: 0.25,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true }
      });
    },
    { scope: root }
  );

  return (
    <section id="top" ref={root} className="relative overflow-hidden pt-32 pb-12 md:pt-40 md:pb-16">
      <div className="absolute inset-x-0 top-0 h-[78svh] opacity-30 md:left-[40%] md:h-[88svh] md:opacity-100">
        {show3d && (
          <Suspense fallback={null}>
            <div className="scene-fade absolute inset-0">
              <ChipScene />
            </div>
          </Suspense>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-transparent md:bg-gradient-to-r md:from-bg md:via-transparent" />
      </div>
      <div className="hero-copy wrap relative">
        <p className="hero-kicker kicker">
          <span className="inline-block size-2 rounded-full bg-acc" />
          Software engineer · {profile.location}
        </p>
        <h1 className="hero-name mt-5 text-[clamp(3.4rem,12vw,9.5rem)] leading-[0.88] font-semibold tracking-[-0.05em]">
          Preston
          <br />
          Leigh<span className="text-acc">.</span>
        </h1>
        <div className="hero-sub mt-7 max-w-xl">
          <p className="text-lg leading-relaxed text-ink/85 md:text-xl">
            I build CI/CD, release automation and data tooling for regulated medical software at Medtronic. I’m an
            IEEE-published deep learning researcher, starting a master’s in AI at Georgia Tech in January 2027.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="btn btn--solid" href="#work" onClick={onAnchorClick}>
              View projects <span aria-hidden="true">↓</span>
            </a>
            <a className="btn" href={profile.links.resume} target="_blank" rel="noreferrer">
              Résumé ↗
            </a>
            <a className="btn" href="#contact" onClick={onAnchorClick}>
              Contact
            </a>
          </div>
        </div>
      </div>
      <dl className="wrap relative mt-16 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 grid-cols-2 lg:mt-24 lg:grid-cols-4">
        {highlights.map(h => (
          <div key={h.k} className="hl flex flex-col bg-bg/90 p-4 backdrop-blur md:p-5">
            <dt className="font-mono text-[11px] tracking-wider text-acc uppercase">{h.k}</dt>
            <dd className="mt-2 text-base leading-snug font-medium md:text-lg">{h.v}</dd>
            <dd className="mt-0.5 text-sm text-mute">{h.d}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
