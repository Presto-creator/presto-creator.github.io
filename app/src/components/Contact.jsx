import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { SplitText } from 'gsap/SplitText';
import { gsap, reducedMotion } from '../lib/smooth.js';
import { profile } from '../data.js';

gsap.registerPlugin(SplitText);

export default function Contact() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      const split = SplitText.create('.contact__title', { type: 'words,lines', mask: 'lines' });
      gsap.from(split.lines, {
        yPercent: 110,
        stagger: 0.1,
        duration: 1.3,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.contact__title', start: 'top 82%' }
      });
      gsap.from('.contact__list li', {
        y: 30,
        opacity: 0,
        stagger: 0.07,
        duration: 0.9,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.contact__list', start: 'top 90%' }
      });
      return () => split.revert();
    },
    { scope: root }
  );

  const items = [
    { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { label: 'LinkedIn', value: 'preston-leigh', href: profile.links.linkedin },
    { label: 'GitHub', value: profile.handle, href: profile.links.github },
    { label: 'Resume', value: 'Google Drive', href: profile.links.resume }
  ];

  return (
    <section className="contact" id="contact" ref={root}>
      <div className="wrap">
        <p className="kicker section__label">
          <span>(05)</span> Contact
        </p>
        <h2 className="contact__title serif">
          Have a role, a project or a question? <em>Let’s talk.</em>
        </h2>
        <ul className="contact__list">
          {items.map(it => (
            <li key={it.label}>
              <a href={it.href} target={it.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                <span className="kicker">{it.label}</span>
                <span className="contact__value serif">{it.value}</span>
                <span className="contact__arrow" aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
        <footer className="foot">
          <span className="kicker">© {new Date().getFullYear()} Preston Leigh</span>
          <span className="kicker">Built with React, GSAP, Lenis and React Bits</span>
          <a className="kicker" href="#top" onClick={e => { e.preventDefault(); window.__lenis ? window.__lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
            Back to top ↑
          </a>
        </footer>
      </div>
    </section>
  );
}
