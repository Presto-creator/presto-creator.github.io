import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, onAnchorClick, reducedMotion } from '../lib/smooth.js';
import DotGrid from '../reactbits/DotGrid.jsx';
import Shuffle from '../reactbits/Shuffle.jsx';
import { intro, profile } from '../data.js';

export default function Hero() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      const tl = gsap.timeline({ defaults: { ease: 'back.out(1.7)' } });
      tl.from('.hud', { y: -80, duration: 0.8 }, 0.1)
        .from('.hero__p1', { scale: 0, opacity: 0, duration: 0.6 }, 0.3)
        .from('.hero__char', { yPercent: 120, rotate: () => gsap.utils.random(-25, 25), opacity: 0, stagger: 0.05, duration: 0.8, ease: 'back.out(2.4)', clearProps: 'transform' }, 0.35)
        .from('.hero__chips li', { y: 30, opacity: 0, stagger: 0.07, duration: 0.6 }, 0.8)
        .from('.hero__copy > *', { y: 24, opacity: 0, stagger: 0.08, duration: 0.7, ease: 'expo.out' }, 0.9)
        .from('.dock', { y: 120, duration: 0.8 }, 1);
      gsap.to('.hero__inner', {
        yPercent: 18,
        opacity: 0.2,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true }
      });
    },
    { scope: root }
  );

  return (
    <section className="hero" id="top" ref={root}>
      <div className="hero__bg" aria-hidden="true">
        <DotGrid dotSize={4} gap={22} baseColor="#2a2633" activeColor="#ffd23f" proximity={150} shockRadius={260} shockStrength={4} fade={0.35} />
      </div>
      <div className="hero__inner wrap">
        <p className="pixel hero__p1">
          <span className="blink" aria-hidden="true">▶</span> Player 1 has entered the game
        </p>
        <h1 className="hero__name" aria-label={profile.name}>
          <span aria-hidden="true" className="hero__line">
            {'PRESTON'.split('').map((c, i) => (
              <span className="hero__char" key={i} style={{ '--d': i }}>
                {c}
              </span>
            ))}
          </span>
          <span aria-hidden="true" className="hero__line hero__line--accent">
            {'LEIGH'.split('').map((c, i) => (
              <span className="hero__char" key={i} style={{ '--d': i + 7 }}>
                {c}
              </span>
            ))}
            <span className="hero__cursor blink">_</span>
          </span>
        </h1>
        <ul className="hero__chips">
          <li>Software Engineer II · Medtronic</li>
          <li>B.S. Computer & Electrical Eng. · Honors</li>
          <li>Georgia Tech OMSCS · AI</li>
        </ul>
        <div className="hero__copy">
          <Shuffle
            text="Hardware brain. Software hands."
            tag="p"
            className="hero__tag"
            textAlign="left"
            shuffleDirection="right"
            duration={0.4}
            shuffleTimes={2}
            stagger={0.025}
            triggerOnHover
            rootMargin="0px"
          />
          <p className="hero__intro">{intro}</p>
          <div className="hero__actions">
            <a className="btn btn--coin" href="#about" onClick={onAnchorClick}>
              <span className="blink" aria-hidden="true">▶</span> Press start
            </a>
            <a className="btn btn--ghost" href={profile.links.resume} target="_blank" rel="noreferrer">
              Resume ↗
            </a>
          </div>
        </div>
      </div>
      <p className="pixel hero__hint" aria-hidden="true">
        Tip: click anywhere for sparks
      </p>
    </section>
  );
}
