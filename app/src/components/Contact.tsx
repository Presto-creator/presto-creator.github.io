import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, reducedMotion } from '../lib/smooth';
import { profile } from '../data';
import QRCode from './QRCode';

function Magnet({ children, href }: { children: React.ReactNode; href: string }) {
  const el = useRef<HTMLAnchorElement>(null);
  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || reducedMotion()) return;
    const r = el.current!.getBoundingClientRect();
    gsap.to(el.current, {
      x: (e.clientX - r.left - r.width / 2) * 0.3,
      y: (e.clientY - r.top - r.height / 2) * 0.4,
      duration: 0.5
    });
  };
  return (
    <a
      ref={el}
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel="noreferrer"
      className="btn"
      onPointerMove={move}
      onPointerLeave={() => gsap.to(el.current, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1,0.4)' })}
    >
      {children}
    </a>
  );
}

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.from('.c-big', {
        yPercent: 40,
        opacity: 0,
        duration: 1.2,
        ease: 'expo.out',
        scrollTrigger: { trigger: root.current, start: 'top 70%' }
      });
      gsap.from('.c-qr', {
        rotateX: -70,
        opacity: 0,
        duration: 1.2,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.c-qr', start: 'top 90%' }
      });
    },
    { scope: root }
  );

  return (
    <section id="contact" ref={root} className="relative overflow-hidden pt-28 pb-10 md:pt-40">
      <div className="wrap">
        <p className="kicker">Contact</p>
        <div className="mt-6 grid gap-12 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <h2 className="c-big text-[clamp(2.6rem,7vw,5.5rem)] leading-[1] font-semibold tracking-[-0.03em]">
              Let’s talk<span className="text-acc">.</span>
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-mute">
              I’m open to software, embedded and AI roles, and always happy to talk about a project. Email is the fastest
              way to reach me.
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-8 inline-block text-lg font-medium break-all text-acc underline decoration-acc/30 underline-offset-8 transition-colors hover:decoration-acc md:text-2xl"
            >
              {profile.email}
            </a>
            <div className="mt-8 flex flex-wrap gap-3">
              <Magnet href={profile.links.linkedin}>LinkedIn ↗</Magnet>
              <Magnet href={profile.links.github}>GitHub ↗</Magnet>
              <Magnet href={profile.links.resume}>Résumé ↗</Magnet>
            </div>
          </div>
          <div className="[perspective:900px]">
            <div className="c-qr panel w-[248px] p-5">
              <div className="rounded-xl bg-white p-3">
                <QRCode size={200} dots="#16181c" corners="#c2410c" />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-mute">Scan to save my contact card.</p>
            </div>
          </div>
        </div>
      </div>
      <footer className="wrap mt-24 flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-6 text-xs text-mute">
        <span>© {new Date().getFullYear()} Preston Leigh</span>
        <span>Built by me with React, TypeScript, GSAP and Three.js</span>
        <a
          href="#top"
          className="inline-flex min-h-11 items-center hover:text-acc"
          onClick={e => (
            e.preventDefault(),
            window.__lenis ? window.__lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: 'smooth' })
          )}
        >
          Back to top ↑
        </a>
      </footer>
    </section>
  );
}
