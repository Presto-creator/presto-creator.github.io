import { useEffect, useState } from 'react';
import { onAnchorClick, getLenis } from '../lib/smooth.js';
import { profile } from '../data.js';

const links = [
  { href: '#about', label: 'About' },
  { href: '#journey', label: 'Journey' },
  { href: '#work', label: 'Work' },
  { href: '#archive', label: 'Archive' }
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const lenis = getLenis();
    document.documentElement.classList.toggle('menu-open', open);
    if (open) lenis?.stop();
    else lenis?.start();
    const onKey = e => e.key === 'Escape' && setOpen(false);
    const onResize = () => window.innerWidth > 860 && setOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const go = e => {
    setOpen(false);
    onAnchorClick(e);
  };

  return (
    <header className={`nav${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <a href="#top" className="nav__mark" onClick={go} aria-label="Preston Leigh, back to top">
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="M3 17h6l3-8 4 15 3-9 2 2h8" />
        </svg>
        <span>Preston Leigh</span>
      </a>
      <nav className="nav__links" aria-label="Sections">
        {links.map(l => (
          <a key={l.href} href={l.href} onClick={go}>
            {l.label}
          </a>
        ))}
      </nav>
      <a className="btn btn--solid nav__cta" href="#contact" onClick={go}>
        Contact
      </a>
      <button
        className="nav__toggle"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen(o => !o)}
      >
        <span />
        <span />
      </button>
      <div id="mobile-menu" className="menu" hidden={!open}>
        <ol>
          {[...links, { href: '#contact', label: 'Contact' }].map((l, i) => (
            <li key={l.href} style={{ '--i': i }}>
              <a href={l.href} onClick={go}>
                <span className="mono">0{i + 1}</span>
                {l.label}
              </a>
            </li>
          ))}
        </ol>
        <p className="mono menu__foot">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </p>
      </div>
    </header>
  );
}
