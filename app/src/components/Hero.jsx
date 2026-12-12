import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { SplitText } from 'gsap/SplitText';
import { gsap, onAnchorClick, reducedMotion } from '../lib/smooth.js';
import RotatingText from '../reactbits/RotatingText.jsx';
import TiltedCard from '../reactbits/TiltedCard.jsx';
import CircularText from '../reactbits/CircularText.jsx';
import { profile, intro } from '../data.js';

gsap.registerPlugin(SplitText);

export default function Hero() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      const split = SplitText.create('.hero__name', { type: 'chars', mask: 'chars' });
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
      tl.from('.nav', { y: -20, opacity: 0, duration: 0.9 }, 0)
        .from(split.chars, { yPercent: 115, duration: 1.3, stagger: 0.035 }, 0.1)
        .from('.hero__role', { y: 24, opacity: 0, filter: 'blur(8px)', duration: 1 }, 0.55)
        .from('.hero__portrait', { y: 60, opacity: 0, rotate: 4, duration: 1.4 }, 0.4)
        .from('.hero__badge', { scale: 0.4, opacity: 0, rotate: -90, duration: 1.4 }, 0.8)
        .from('.hero__intro > *', { y: 20, opacity: 0, stagger: 0.08, duration: 0.9 }, 0.8);

      gsap.to('.hero__name', {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true }
      });
      gsap.to('.hero__portrait-wrap', {
        yPercent: -18,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true }
      });
      return () => split.revert();
    },
    { scope: root }
  );

  const back = (
    <div className="card-back">
      <p className="kicker">Quick facts</p>
      <ul>
        <li>
          <b>Now</b> {profile.role}, {profile.company}
        </li>
        <li>
          <b>Studied</b> Computer & Electrical Engineering, UW–Stout (Honors)
        </li>
        <li>
          <b>Next</b> M.S. CS, AI specialization, Georgia Tech
        </li>
        <li>
          <b>Off hours</b> mountain biking, volleyball, disc golf
        </li>
      </ul>
      <p className="kicker">Tap to flip back</p>
    </div>
  );

  return (
    <section className="hero" id="top" ref={root}>
      <div className="hero__top wrap">
        <p className="kicker">Portfolio · Engineer · Est. at age 12</p>
        <p className="kicker hero__issue">Computer & Electrical Engineering · Software · AI</p>
      </div>
      <h1 className="hero__name" aria-label="Preston Leigh">
        Preston Leigh
      </h1>
      <div className="hero__grid wrap">
        <div className="hero__role">
          <span className="serif">An engineer who</span>
          <RotatingText
            texts={['writes software.', 'designs circuits.', 'builds medical tech.', 'is studying AI.', 'ships games.']}
            mainClassName="hero__rotator"
            effect="blur"
            splitBy="characters"
            staggerDuration={0.02}
            rotationInterval={2400}
          />
        </div>
        <div className="hero__portrait-wrap">
          <TiltedCard
            imageSrc={profile.portrait}
            altText={profile.portraitAlt}
            containerHeight="100%"
            containerWidth="100%"
            imageHeight="100%"
            imageWidth="100%"
            rotateAmplitude={10}
            scaleOnHover={1.03}
            showTooltip={false}
            radius={28}
            glare={0.35}
            backContent={back}
            className="hero__portrait"
            intro={false}
          />
          <div className="hero__badge" aria-hidden="true">
            <CircularText
              text="COMPUTER ✳ ELECTRICAL ✳ SOFTWARE ✳ AI ✳ "
              size={128}
              fontSize={11.5}
              fontWeight={500}
              letterSpacing={2}
              spinDuration={18}
              onHover="speedUp"
            >
              <span className="hero__badge-core">PL</span>
            </CircularText>
          </div>
        </div>
        <div className="hero__intro">
          <p>{intro}</p>
          <div className="hero__actions">
            <a className="btn btn--ink" href="#work" onClick={onAnchorClick}>
              View the work <span aria-hidden="true">→</span>
            </a>
            <a className="btn btn--line" href={profile.links.resume} target="_blank" rel="noreferrer">
              Resume <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
