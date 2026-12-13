import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { AnimatePresence, motion } from 'motion/react';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { gsap, reducedMotion, type ScrollTrigger } from '../lib/smooth';

gsap.registerPlugin(DrawSVGPlugin, MotionPathPlugin);
import { timeline } from '../data';
import { sound } from '../lib/sound';
import Heading from './Heading';

// The timeline as an oscilloscope: each chapter is a pulse on the trace. On
// wide screens the section pins and the probe sweeps across as you scroll;
// you can also tap any pulse. On phones it becomes a vertical trace.
const W = 1200;
const H = 260;
const n = timeline.length;
const xs = timeline.map((_, i) => 90 + (i * (W - 180)) / (n - 1));

function wave() {
  let d = `M 0 ${H / 2}`;
  xs.forEach((x, i) => {
    const amp = 46 + i * 9;
    d += ` L ${x - 38} ${H / 2} C ${x - 22} ${H / 2}, ${x - 16} ${H / 2 - amp}, ${x} ${H / 2 - amp}`;
    d += ` C ${x + 16} ${H / 2 - amp}, ${x + 22} ${H / 2 + amp * 0.45}, ${x + 38} ${H / 2}`;
  });
  return d + ` L ${W} ${H / 2}`;
}
const D = wave();

export default function Journey() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const st = useRef<ScrollTrigger | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 900px)', () => {
        if (reducedMotion()) return;
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: '.scope-pin',
            start: 'top top',
            end: () => `+=${n * 70}%`,
            pin: true,
            scrub: 0.5,
            onUpdate: s => {
              const i = Math.min(n - 1, Math.floor(s.progress * n * 0.999));
              setActive(prev => {
                if (prev !== i) sound.tick(i);
                return i;
              });
            }
          }
        });
        st.current = tl.scrollTrigger ?? null;
        tl.fromTo('.scope-trace', { drawSVG: '0%' }, { drawSVG: '100%', ease: 'none' }, 0).to(
          '.scope-probe',
          { ease: 'none', motionPath: { path: '.scope-trace', align: '.scope-trace', alignOrigin: [0.5, 0.5] } },
          0
        );
      });
      mm.add('(max-width: 899px)', () => {
        if (reducedMotion()) return;
        gsap.fromTo(
          '.mj-line',
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: { trigger: '.mj', start: 'top 70%', end: 'bottom 70%', scrub: true }
          }
        );
        gsap.utils.toArray<HTMLElement>('.mj-item').forEach(el =>
          gsap.from(el, {
            opacity: 0,
            x: 24,
            duration: 0.8,
            ease: 'expo.out',
            scrollTrigger: { trigger: el, start: 'top 85%' }
          })
        );
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  const jump = (i: number) => {
    sound.tick(i);
    const s = st.current;
    if (s && window.__lenis) window.__lenis.scrollTo(s.start + ((s.end - s.start) * (i + 0.5)) / n, { duration: 1.2 });
    else setActive(i);
  };

  const m = timeline[active];

  return (
    <section id="journey" ref={root} className="pt-28 md:pt-40">
      <div className="wrap">
        <Heading n="02" label="Journey">
          From Roblox scripts to <em>medical software</em> to AI.
        </Heading>
      </div>

      <div className="scope-pin hidden min-h-[100svh] items-center min-[900px]:flex">
        <div className="wrap w-full">
          <div className="panel relative overflow-hidden p-4 md:p-6">
            <div className="flex items-center justify-between font-mono text-xs text-mute">
              <span>CH1 · CAREER · 1 chapter / div</span>
              <span className="text-acc">● RUN</span>
            </div>
            <svg
              viewBox={`0 0 ${W} ${H}`}
              className="mt-3 w-full"
              role="group"
              aria-label="Career timeline as an oscilloscope trace"
            >
              <defs>
                <pattern id="grid" width="60" height="26" patternUnits="userSpaceOnUse">
                  <path d="M60 0H0V26" fill="none" stroke="rgb(255 255 255 / .06)" />
                </pattern>
              </defs>
              <rect width={W} height={H} fill="url(#grid)" />
              <path d={D} fill="none" stroke="rgb(77 225 255 / .16)" strokeWidth="2" />
              <path
                className="scope-trace"
                d={D}
                fill="none"
                stroke="var(--color-acc)"
                strokeWidth="2.5"
                style={{ filter: 'drop-shadow(0 0 6px rgb(77 225 255 / .8))' }}
              />
              {xs.map((x, i) => (
                <g
                  key={i}
                  className="cursor-pointer"
                  onClick={() => jump(i)}
                  role="button"
                  aria-label={`${timeline[i].when}: ${timeline[i].title}`}
                  tabIndex={0}
                  onKeyDown={e => e.key === 'Enter' && jump(i)}
                >
                  <rect x={x - 50} y={0} width={100} height={H} fill="transparent" />
                  <line
                    x1={x}
                    x2={x}
                    y1={H - 30}
                    y2={H - 18}
                    stroke={i === active ? 'var(--color-acc)' : 'rgb(255 255 255 / .3)'}
                    strokeWidth="2"
                  />
                  <text
                    x={x}
                    y={H - 2}
                    textAnchor="middle"
                    className="font-mono"
                    fontSize="13"
                    fill={i === active ? 'var(--color-acc)' : 'rgb(255 255 255 / .5)'}
                  >
                    {timeline[i].when}
                  </text>
                </g>
              ))}
              <circle
                className="scope-probe"
                r="7"
                fill="#fff"
                cx={0}
                cy={H / 2}
                style={{ filter: 'drop-shadow(0 0 10px var(--color-acc))' }}
              />
            </svg>
            <div className="mt-4 min-h-[170px] border-t border-white/10 pt-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  className="grid gap-6 md:grid-cols-[220px_1fr]"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35 }}
                >
                  <div>
                    <p className="font-mono text-sm text-acc">{m.when}</p>
                    <p className="mt-1 font-mono text-xs text-mute">
                      {String(active + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-3xl font-semibold tracking-tight">{m.title}</h3>
                    <p className="mt-1 text-mute">{m.place}</p>
                    <p className="mt-3 max-w-3xl text-lg leading-relaxed">{m.text}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      <ol className="mj wrap relative space-y-10 pb-4 pl-8 min-[900px]:hidden">
        <span className="mj-line absolute top-1 bottom-0 left-[7px] w-[2px] origin-top bg-acc" aria-hidden="true" />
        {timeline.map(t => (
          <li key={t.when + t.title} className="mj-item relative">
            <span
              className="absolute top-1.5 -left-8 size-4 rounded-[4px] border-2 border-acc bg-bg"
              aria-hidden="true"
            />
            <p className="font-mono text-sm text-acc">{t.when}</p>
            <h3 className="mt-1 text-2xl font-semibold">{t.title}</h3>
            <p className="text-mute">{t.place}</p>
            <p className="mt-2 leading-relaxed">{t.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
