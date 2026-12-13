import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, reducedMotion, ScrollTrigger } from '../lib/smooth';
import { profile } from '../data';
import { sound } from '../lib/sound';
import { game, COIN_COUNT, useGame } from '../lib/game';
import QRCode from './QRCode';

// Stage 1-6: the "Continue?" screen, with a countdown that loops, the ways
// to get in touch and a QR code that saves Preston's contact card.
export default function Continue() {
  const root = useRef<HTMLElement>(null);
  const [n, setN] = useState(9);
  const { coins } = useGame();

  useEffect(() => {
    let id = 0;
    const st = ScrollTrigger.create({
      trigger: root.current,
      start: 'top 60%',
      onToggle: s => {
        window.clearInterval(id);
        if (s.isActive && !reducedMotion()) id = window.setInterval(() => setN(v => (v === 0 ? 9 : v - 1)), 1000);
      },
      onEnter: () => game.unlock('end', 'Final stage', 'You made it to the end of the page.')
    });
    return () => {
      window.clearInterval(id);
      st.kill();
    };
  }, []);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.from('.cont-title', {
        scale: 0.4,
        opacity: 0,
        duration: 1,
        ease: 'back.out(2)',
        scrollTrigger: { trigger: root.current, start: 'top 70%' }
      });
    },
    { scope: root }
  );

  return (
    <section id="contact" ref={root} className="relative overflow-hidden pt-24 pb-28 text-center md:pt-32 md:pb-10">
      <div className="wrap">
        <p className="label justify-center">
          <span className="rounded-md bg-coral px-1.5 py-0.5 text-night">1-6</span> Final stage
        </p>
        <h2 className="cont-title mt-6 text-[clamp(3.4rem,12vw,9rem)] leading-[0.9] font-extrabold tracking-[-0.04em]">
          Continue<span className="text-coral">?</span>
        </h2>
        <p className="pix mt-3 text-5xl text-coral tabular-nums md:text-6xl" aria-hidden="true">
          {n}
        </p>
        <p className="mx-auto mt-6 max-w-xl text-xl text-mute">
          Insert a message to start a new game. I’m always up for talking about software, hardware, AI or a good
          hackathon idea.
        </p>
        <a
          href={`mailto:${profile.email}`}
          onClick={() => sound.play('coin')}
          className="mt-6 inline-block text-xl font-semibold break-all text-coral underline decoration-2 underline-offset-8 md:text-3xl"
        >
          {profile.email}
        </a>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a className="gbtn" href={profile.links.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a className="gbtn gbtn--ghost" href={profile.links.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a className="gbtn gbtn--ghost" href={profile.links.resume} target="_blank" rel="noreferrer">
            Résumé
          </a>
        </div>
        <div className="box mx-auto mt-14 flex max-w-md items-center gap-5 p-4 text-left">
          <div className="shrink-0 rounded-xl bg-ink p-2.5">
            <QRCode size={120} dots="#14102a" corners="#c9304a" type="dots" cornerType="extra-rounded" />
          </div>
          <div>
            <p className="pix text-sm text-coral">Save code</p>
            <p className="mt-1 text-sm leading-relaxed text-mute">
              Scan with your phone camera to save my contact card.
            </p>
            <p className="pix mt-2 text-xs text-mute">
              Coins found: {coins.length}/{COIN_COUNT}
            </p>
          </div>
        </div>
      </div>
      <footer className="wrap mt-20 flex flex-wrap items-center justify-between gap-3 border-t-2 border-plum-2 pt-6 text-sm text-mute">
        <span>© {new Date().getFullYear()} Preston Leigh</span>
        <span className="pix text-xs">Built with React · Three.js · GSAP · Motion · Howler</span>
        <a
          href="#top"
          className="inline-flex min-h-11 items-center hover:text-coral"
          onClick={e => (
            e.preventDefault(),
            window.__lenis ? window.__lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: 'smooth' })
          )}
        >
          New game ↑
        </a>
      </footer>
    </section>
  );
}
