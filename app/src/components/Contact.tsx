import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, reducedMotion } from '../lib/smooth';
import { profile } from '../data';
import { sound } from '../lib/sound';
import QRCode from './QRCode';

// Sheet 06: a business card you can turn over. The back carries a QR code
// that saves Preston's contact details to a phone.
export default function Contact() {
  const root = useRef<HTMLElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const [flipped, setFlipped] = useState(false);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.from('.bc', {
        rotateX: 60,
        y: 80,
        opacity: 0,
        duration: 1.4,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.bc', start: 'top 85%' }
      });
      gsap.from('.ct-line', {
        yPercent: 100,
        stagger: 0.08,
        duration: 1.1,
        ease: 'expo.out',
        scrollTrigger: { trigger: root.current, start: 'top 70%' }
      });
    },
    { scope: root }
  );

  const tilt = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || reducedMotion()) return;
    const r = card.current!.getBoundingClientRect();
    gsap.to(card.current, {
      rotateX: -((e.clientY - r.top) / r.height - 0.5) * 16,
      rotateY: ((e.clientX - r.left) / r.width - 0.5) * 16,
      duration: 0.5
    });
  };

  return (
    <section id="contact" ref={root} className="grid-paper border-t border-rule pt-24 pb-8 md:pt-36">
      <div className="wrap grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div>
          <p className="tag">Sheet 06 — Contact</p>
          <h2 className="mt-5 text-[clamp(3rem,8.5vw,7.4rem)] leading-[0.9] font-semibold tracking-[-0.05em]">
            <span className="block overflow-hidden pb-1">
              <span className="ct-line block">Have a problem</span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="ct-line block">
                worth <i className="font-normal text-blue">solving?</i>
              </span>
            </span>
          </h2>
          <a
            href={`mailto:${profile.email}`}
            onClick={() => sound.play('coin')}
            className="mt-8 inline-block text-xl break-all underline decoration-blue decoration-2 underline-offset-8 hover:text-blue md:text-3xl"
          >
            {profile.email}
          </a>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="btn" href={profile.links.linkedin} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
            <a className="btn" href={profile.links.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            <a className="btn btn--blue" href={profile.links.resume} target="_blank" rel="noreferrer">
              Résumé ↗
            </a>
          </div>
        </div>

        <div className="flex flex-col items-center">
          <div
            className="bc w-full max-w-[420px] [perspective:1400px]"
            onPointerMove={tilt}
            onPointerLeave={() => gsap.to(card.current, { rotateX: 0, rotateY: 0, duration: 0.9 })}
          >
            <div ref={card}>
              <button
                type="button"
                onClick={() => (sound.play('open'), setFlipped(f => !f))}
                className={`flip block aspect-[1.75] w-full text-left ${flipped ? 'is-flipped' : ''}`}
                aria-label={flipped ? 'Show the front of the card' : 'Turn the card over to see a QR code'}
              >
                <span className="flip-inner block">
                  <span className="flip-face flex flex-col justify-between rounded-2xl bg-ink p-6 text-paper shadow-[0_40px_80px_-30px_rgb(15_23_41/.6)]">
                    <span className="flex items-center justify-between">
                      <span className="grid size-9 place-items-center rounded-md bg-blue font-mono text-sm">PL</span>
                      <span className="tag !text-paper/60">Tap to turn ↻</span>
                    </span>
                    <span>
                      <span className="block text-3xl font-semibold tracking-tight">{profile.name}</span>
                      <span className="mt-1 block text-sm text-paper/70">
                        {profile.role} · {profile.company}
                      </span>
                      <span className="mt-0.5 block text-sm text-paper/70">CompE + EE · Georgia Tech OMSCS (AI)</span>
                    </span>
                  </span>
                  <span className="flip-face flip-back flex items-center gap-5 rounded-2xl bg-white p-5 shadow-[0_40px_80px_-30px_rgb(15_23_41/.4)]">
                    <QRCode size={140} dots="#0f1729" corners="#2346ff" type="classy-rounded" />
                    <span className="text-sm leading-relaxed text-mute">
                      <span className="block font-medium text-ink">Scan to save my contact.</span>
                      Name, email, LinkedIn and GitHub, straight to your phone.
                    </span>
                  </span>
                </span>
              </button>
            </div>
          </div>
          <p className="tag mt-6">Fig. 6 — Card, 85 × 49 mm</p>
        </div>
      </div>
      <footer className="wrap mt-24 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-6 text-sm text-mute">
        <span>© {new Date().getFullYear()} Preston Leigh</span>
        <span className="tag">Drawn in React, TypeScript, GSAP, Theatre.js and Tailwind</span>
        <a
          href="#top"
          className="inline-flex min-h-11 items-center hover:text-blue"
          onClick={e => (
            e.preventDefault(),
            window.__lenis ? window.__lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: 'smooth' })
          )}
        >
          Back to sheet 01 ↑
        </a>
      </footer>
    </section>
  );
}
