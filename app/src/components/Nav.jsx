import { useEffect, useState } from 'react';
import { onAnchorClick, getLenis } from '../lib/smooth.js';
import { profile } from '../data.js';

const links = [
  { href: '#about', label: 'About' },
  { href: '#journey', label: 'Chapters' },
  { href: '#work', label: 'Work' },
  { href: '#archive', label: 'Index' },
  { href: '#contact', label: 'Contact' }
];

function useClock() {
  const fmt = () =>
    new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'America/Chicago' }).format(new Date());
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 20000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const time = useClock();

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > 200 && y > last);
      last = y;
    };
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
    <header className={`nav${hidden && !open ? ' is-hidden' : ''}${open ? ' is-open' : ''}`}>
      <a href="#top" className="nav__mark" onClick={go}>
        Preston Leigh<sup>®</sup>
      </a>
      <nav className="nav__links" aria-label="Sections">
        {links.map(l => (
          <a key={l.href} href={l.href} onClick={go}>
            {l.label}
          </a>
        ))}
      </nav>
      <p className="nav__time">
        <span className="dot" aria-hidden="true" /> {time} in Minnesota
      </p>
      <button
        className="nav__toggle"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(o => !o)}
      >
        {open ? 'Close' : 'Menu'}
      </button>
      <div id="mobile-menu" className="menu" hidden={!open}>
        <ol>
          {links.map((l, i) => (
            <li key={l.href} style={{ '--i': i }}>
              <a href={l.href} onClick={go}>
                <em>{String(i + 1).padStart(2, '0')}</em> {l.label}
              </a>
            </li>
          ))}
        </ol>
        <a className="menu__mail" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
      </div>
    </header>
  );
}
