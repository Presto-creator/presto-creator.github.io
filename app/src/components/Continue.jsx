import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger, reducedMotion } from '../lib/smooth.js';
import FuzzyText from '../reactbits/FuzzyText.jsx';
import Counter from '../reactbits/Counter.jsx';
import { profile } from '../data.js';

// "Continue?" screen with a countdown that loops while it is on screen.
function Countdown() {
  const ref = useRef(null);
  const [n, setN] = useState(9);

  useEffect(() => {
    if (reducedMotion()) return undefined;
    let id = null;
    const st = ScrollTrigger.create({
      trigger: ref.current,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: self => {
        clearInterval(id);
        if (self.isActive) id = setInterval(() => setN(v => (v === 0 ? 9 : v - 1)), 1000);
      }
    });
    return () => {
      clearInterval(id);
      st.kill();
    };
  }, []);

  return (
    <span className="continue__count" ref={ref} aria-hidden="true">
      <Counter value={n} fontSize={120} fontWeight={800} direction="down" duration={0.5} />
    </span>
  );
}

export default function Continue() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.from('.continue__btns li', {
        y: 40,
        opacity: 0,
        stagger: 0.08,
        duration: 0.7,
        ease: 'back.out(1.8)',
        scrollTrigger: { trigger: '.continue__btns', start: 'top 92%' }
      });
    },
    { scope: root }
  );

  const items = [
    { label: 'Email me', href: `mailto:${profile.email}`, main: true },
    { label: 'LinkedIn', href: profile.links.linkedin },
    { label: 'GitHub', href: profile.links.github },
    { label: 'Resume', href: profile.links.resume }
  ];

  return (
    <section className="continue" id="contact" ref={root}>
      <div className="wrap">
        <p className="pixel label">
          <span>06</span> Contact
        </p>
        <div className="continue__head">
          <h2 className="sr-only">Continue? Get in touch.</h2>
          <div aria-hidden="true" className="continue__fuzz">
            <FuzzyText fontSize="clamp(3.2rem, 11vw, 9rem)" fontWeight={800} color="#f4f1ea" baseIntensity={0.08} hoverIntensity={0.4} fontFamily="'Bricolage Grotesque', sans-serif">
              CONTINUE?
            </FuzzyText>
          </div>
          <Countdown />
        </div>
        <p className="lead continue__lead">
          Have a role, a project or a question? Pick a button below and say hi.
        </p>
        <ul className="continue__btns">
          {items.map(it => (
            <li key={it.label}>
              <a
                className={`btn ${it.main ? 'btn--coin' : 'btn--ghost'} btn--lg`}
                href={it.href}
                target={it.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
              >
                {it.label} {it.href.startsWith('http') ? '↗' : '→'}
              </a>
            </li>
          ))}
        </ul>
        <p className="continue__mail">{profile.email}</p>
      </div>
      <footer className="foot wrap">
        <span className="pixel">© {new Date().getFullYear()} Preston Leigh</span>
        <span className="pixel">Built with React, GSAP, Lenis and React Bits</span>
        <span className="pixel">Thanks for playing</span>
      </footer>
    </section>
  );
}
