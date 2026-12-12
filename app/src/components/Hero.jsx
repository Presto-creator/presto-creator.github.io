import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { SplitText } from 'gsap/SplitText';
import { gsap, onAnchorClick, reducedMotion } from '../lib/smooth.js';
import Threads from '../reactbits/Threads.jsx';
import DecryptedText from '../reactbits/DecryptedText.jsx';
import StarBorder from '../reactbits/StarBorder.jsx';
import { profile } from '../data.js';

gsap.registerPlugin(SplitText);

const isSmall = () => typeof window !== 'undefined' && window.innerWidth < 760;

export default function Hero() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      const split = SplitText.create('.hero__title', { type: 'lines', mask: 'lines', linesClass: 'line' });
      const tl = gsap.timeline({ defaults: { ease: 'expo.out', duration: 1.1 } });
      tl.from('.nav', { y: -24, opacity: 0, duration: 0.9 }, 0)
        .from('.hero__eyebrow', { y: 16, opacity: 0, filter: 'blur(8px)' }, 0.15)
        .from(split.lines, { yPercent: 110, stagger: 0.09 }, 0.25)
        .from('.hero__sub', { y: 20, opacity: 0, filter: 'blur(10px)' }, 0.6)
        .from('.hero__actions > *', { y: 18, opacity: 0, stagger: 0.08 }, 0.72)
        .from('.hero__facts li', { opacity: 0, y: 10, stagger: 0.07, duration: 0.8 }, 0.9)
        .from('.hero__bg', { opacity: 0, scale: 1.06, duration: 1.8, ease: 'power2.out' }, 0);

      // Content drifts up and fades as the hero scrolls away.
      gsap.to('.hero__inner', {
        yPercent: -18,
        opacity: 0.2,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true }
      });
      return () => split.revert();
    },
    { scope: root }
  );

  return (
    <section className="hero" id="top" ref={root}>
      <div className="hero__bg" aria-hidden="true">
        <Threads
          color="#eceee8"
          accentColor="#c8ff3d"
          amplitude={1.4}
          distance={0.3}
          lineCount={isSmall() ? 40 : 80}
          thickness={0.55}
          angle={18}
          speed={0.45}
          brightness={1.25}
          enableMouseInteraction
        />
        <div className="hero__scrim" />
      </div>

      <div className="hero__inner wrap">
        <p className="hero__eyebrow mono">
          <span className="dot" aria-hidden="true" />
          <DecryptedText
            text={`${profile.name} · ${profile.role} @ ${profile.company}`}
            animateOn="view"
            sequential
            speed={28}
            revealDirection="start"
            characters="01<>/{}[]=+*#"
          />
        </p>
        <h1 className="hero__title">
          Hardware brain.
          <br />
          Software hands.
          <br />
          <em>AI next.</em>
        </h1>
        <p className="hero__sub">
          Computer and electrical engineer writing software for medical technology at Medtronic. Next: a
          master’s in computer science with an AI focus at Georgia Tech.
        </p>
        <div className="hero__actions">
          <StarBorder
            as="a"
            href="#work"
            onClick={onAnchorClick}
            color="#c8ff3d"
            radius={999}
            duration={5}
            backgroundColor="#c8ff3d"
            textColor="#07080a"
            borderColor="rgba(200,255,61,.35)"
            className="hero__cta"
          >
            See my work <span aria-hidden="true">↓</span>
          </StarBorder>
          <a className="btn btn--ghost" href={profile.links.resume} target="_blank" rel="noreferrer">
            Resume <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <ul className="hero__facts wrap mono" aria-label="Quick facts">
        <li>
          <span>B.S. CEE, Honors</span> UW–Stout
        </li>
        <li>
          <span>SWE II</span> Medtronic
        </li>
        <li>
          <span>M.S. CS · AI</span> Georgia Tech
        </li>
        <li className="hero__scroll" aria-hidden="true">
          Scroll <i />
        </li>
      </ul>
    </section>
  );
}
