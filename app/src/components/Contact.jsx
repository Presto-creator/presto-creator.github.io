import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { SplitText } from 'gsap/SplitText';
import { gsap, reducedMotion } from '../lib/smooth.js';
import Magnet from '../reactbits/Magnet.jsx';
import { profile } from '../data.js';

gsap.registerPlugin(SplitText);

export default function Contact() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      const split = SplitText.create('.contact__title', { type: 'chars,words', mask: 'chars' });
      gsap.from(split.chars, {
        yPercent: 120,
        stagger: 0.022,
        duration: 1,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.contact__title', start: 'top 82%' }
      });
      gsap.from('.contact__links li', {
        y: 30,
        opacity: 0,
        stagger: 0.08,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.contact__links', start: 'top 90%' }
      });
      return () => split.revert();
    },
    { scope: root }
  );

  const items = [
    { label: 'Email me', href: `mailto:${profile.email}`, solid: true },
    { label: 'LinkedIn', href: profile.links.linkedin },
    { label: 'GitHub', href: profile.links.github },
    { label: 'Resume', href: profile.links.resume }
  ];

  return (
    <section className="contact section" id="contact" ref={root}>
      <div className="wrap">
        <p className="eyebrow mono">
          <span>[ 05 ]</span> Open channel
        </p>
        <h2 className="contact__title">Let’s build something.</h2>
        <p className="contact__sub">
          Have a role, a project or a question? My inbox is open.
        </p>
        <a className="contact__email" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <ul className="contact__links">
          {items.map(it => (
            <li key={it.label}>
              <Magnet padding={60} magnetStrength={3}>
                <a
                  className={`btn ${it.solid ? 'btn--solid' : 'btn--ghost'} btn--lg`}
                  href={it.href}
                  target={it.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                >
                  {it.label} <span aria-hidden="true">↗</span>
                </a>
              </Magnet>
            </li>
          ))}
        </ul>
      </div>
      <footer className="foot wrap mono">
        <span>© {new Date().getFullYear()} Preston Leigh</span>
        <span>Built with React, GSAP, Lenis and React Bits</span>
      </footer>
    </section>
  );
}
