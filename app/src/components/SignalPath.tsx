import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { gsap, reducedMotion, ScrollTrigger } from '../lib/smooth';

gsap.registerPlugin(DrawSVGPlugin, MotionPathPlugin);

// One long circuit trace runs down the left edge of the page on wide screens.
// It draws itself as you scroll, a packet of light rides along it, and each
// section's node lights up as the packet reaches it.
export default function SignalPath({ children }: { children: ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [geo, setGeo] = useState<{ d: string; h: number; nodes: { y: number; id: string }[] } | null>(null);

  useLayoutEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const measure = () => {
      const secs = [...el.querySelectorAll<HTMLElement>(':scope > section')];
      const h = el.offsetHeight;
      const nodes = secs.map(s => ({ y: s.offsetTop + 120, id: s.id }));
      let d = 'M 20 0';
      nodes.forEach((n, i) => {
        const x = i % 2 ? 20 : 34;
        d += ` L ${i % 2 ? 34 : 20} ${n.y - 40} L ${x} ${n.y - 26} L ${x} ${n.y}`;
      });
      d += ` L 20 ${h}`;
      setGeo({ d, h, nodes });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useLayoutEffect(() => {
    if (!geo || reducedMotion() || window.innerWidth < 1280) return;
    const ctx = gsap.context(() => {
      const st = { trigger: wrap.current, start: 'top 50%', end: 'bottom 50%', scrub: 0.6 };
      gsap.fromTo('.sp-line', { drawSVG: '0%' }, { drawSVG: '100%', ease: 'none', scrollTrigger: st });
      gsap.to('.sp-packet', {
        ease: 'none',
        motionPath: { path: '.sp-line', align: '.sp-line', alignOrigin: [0.5, 0.5] },
        scrollTrigger: st
      });
      geo.nodes.forEach(n =>
        ScrollTrigger.create({
          trigger: `#${n.id}`,
          start: 'top 50%',
          toggleClass: { targets: `.sp-node-${n.id}`, className: 'is-on' }
        })
      );
    }, wrap);
    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [geo]);

  return (
    <div ref={wrap} className="relative">
      {geo && (
        <svg
          className="pointer-events-none absolute top-0 hidden xl:block"
          style={{ left: 'max(8px, calc((100vw - 1240px) / 2 - 52px))' }}
          width="56"
          height={geo.h}
          aria-hidden="true"
        >
          <path d={geo.d} fill="none" stroke="rgb(255 255 255 / .07)" strokeWidth="2" />
          <path
            className="sp-line"
            d={geo.d}
            fill="none"
            stroke="var(--color-acc)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {geo.nodes.map((n, i) => (
            <g key={n.id} className={`sp-node sp-node-${n.id}`}>
              <rect x={(i % 2 ? 20 : 34) - 7} y={n.y - 7} width="14" height="14" rx="3" />
            </g>
          ))}
          <circle className="sp-packet" r="5" fill="#fff" style={{ filter: 'drop-shadow(0 0 8px var(--color-acc))' }} />
        </svg>
      )}
      {children}
    </div>
  );
}
