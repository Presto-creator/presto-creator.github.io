import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../lib/smooth.js';

// Desktop-only oscilloscope trace on the left edge: the waveform draws
// itself as the visitor scrolls, and the readout shows how far they are.
const sections = ['top', 'about', 'journey', 'work', 'archive', 'contact'];

function wavePath() {
  let d = 'M12 0';
  const steps = 120;
  for (let i = 1; i <= steps; i++) {
    const y = (i / steps) * 1000;
    const amp = 5 + 4 * Math.sin(i / 9);
    const x = 12 + Math.sin(i * 0.9) * amp * (i % 17 < 3 ? 1.8 : 1);
    d += ` L${x.toFixed(2)} ${y.toFixed(1)}`;
  }
  return d;
}
const D = wavePath();

export default function SignalRail() {
  const root = useRef(null);

  useGSAP(
    () => {
      const path = root.current.querySelector('.rail__live');
      const len = path.getTotalLength();
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      gsap.to(path, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 0.4 }
      });
      const readout = root.current.querySelector('.rail__readout');
      sections.forEach((id, i) => {
        const el = document.getElementById(id);
        if (!el) return;
        gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: 'top center',
            end: 'bottom center',
            onToggle: self => {
              if (self.isActive) readout.textContent = `0${i + 1} / 0${sections.length}`;
            }
          }
        });
      });
    },
    { scope: root }
  );

  return (
    <div className="rail" ref={root} aria-hidden="true">
      <svg viewBox="0 0 24 1000" preserveAspectRatio="none">
        <path className="rail__ghost" d={D} />
        <path className="rail__live" d={D} />
      </svg>
      <span className="rail__readout mono">01 / 06</span>
    </div>
  );
}
