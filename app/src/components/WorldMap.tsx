import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { gsap, reducedMotion } from '../lib/smooth';
import { profile, timeline } from '../data';
import { sound } from '../lib/sound';
import { game } from '../lib/game';
import Heading from './Heading';
import Coin from './Coin';

gsap.registerPlugin(MotionPathPlugin);

// Stage 1-2: the career as a world map. On wide screens the section pins,
// the map slides sideways and Preston's token walks the path (GSAP
// MotionPath), clearing each level as it arrives. Phones get a vertical trail.
const STEP = 560;
const W = STEP * timeline.length;
const H = 600;
const pts = timeline.map((_, i) => [STEP / 2 + i * STEP, i % 2 ? 210 : 400] as const);
const D =
  pts.reduce((d, [x, y], i) => {
    if (i === 0) return `M 0 ${y} L ${x} ${y}`;
    const [px, py] = pts[i - 1];
    const mx = (px + x) / 2;
    return `${d} C ${mx} ${py}, ${mx} ${y}, ${x} ${y}`;
  }, '') + ` L ${W} ${pts[pts.length - 1][1]}`;

export default function WorldMap() {
  const root = useRef<HTMLElement>(null);
  const [reached, setReached] = useState(-1);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: '.wm-pin',
            start: 'top top',
            end: () => `+=${W - window.innerWidth + window.innerHeight}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            onUpdate: s => {
              const tokenX = 0 + s.progress * W;
              const idx = pts.reduce((m, [x], i) => (tokenX >= x - 40 ? i : m), -1);
              setReached(prev => {
                if (idx > prev && idx >= 0) sound.play(idx === pts.length - 1 ? 'coin' : 'click');
                return idx;
              });
              if (s.progress > 0.98) game.unlock('map', 'World explorer', 'You walked the whole career map.');
            }
          }
        });
        tl.to('.wm-map', { x: () => -(W - window.innerWidth) }, 0).to(
          '.wm-token',
          { motionPath: { path: '.wm-path', align: '.wm-path', alignOrigin: [0.5, 0.9] } },
          0
        );
      });
      mm.add('(max-width: 1023px), (prefers-reduced-motion: reduce)', () => {
        setReached(timeline.length - 1);
        if (reducedMotion()) return;
        gsap.utils.toArray<HTMLElement>('.wv-item').forEach(el =>
          gsap.from(el, {
            opacity: 0,
            y: 30,
            scale: 0.95,
            duration: 0.7,
            ease: 'back.out(1.6)',
            scrollTrigger: { trigger: el, start: 'top 85%' }
          })
        );
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section id="journey" ref={root} className="relative pt-24 md:pt-32">
      <div className="wrap">
        <Heading stage="1-2" label="World map">
          Six levels, <mark>one long run.</mark>
        </Heading>
      </div>

      <div className="wm-pin relative hidden h-[100svh] overflow-hidden motion-safe:lg:block">
        <div className="wm-map absolute top-1/2 left-0 -translate-y-1/2" style={{ width: W, height: H }}>
          <svg width={W} height={H} className="absolute inset-0" aria-hidden="true">
            <path d={D} fill="none" stroke="#2a2259" strokeWidth="30" strokeLinecap="round" />
            <path
              className="wm-path"
              d={D}
              fill="none"
              stroke="#a69fca"
              strokeWidth="4"
              strokeDasharray="2 18"
              strokeLinecap="round"
            />
          </svg>
          {pts.map(([x, y], i) => {
            const t = timeline[i];
            const up = i % 2 === 0;
            const done = reached >= i;
            return (
              <div key={t.when + t.title}>
                <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: x, top: y }}>
                  <div
                    className={`pix grid size-14 place-items-center rounded-2xl border-4 text-sm transition-all duration-500 ${done ? 'scale-110 border-coral bg-coral text-night' : 'border-plum-2 bg-plum text-mute'}`}
                  >
                    {done ? '★' : `${i + 1}`}
                  </div>
                </div>
                <article
                  className={`box absolute w-[380px] -translate-x-1/2 p-5 transition-all duration-500 ${done ? 'opacity-100' : 'translate-y-3 opacity-45'}`}
                  style={{ left: x, ...(up ? { bottom: H - y + 50 } : { top: y + 50 }) }}
                >
                  <p className="pix text-xs text-coral">
                    Level 1-{i + 1} · {t.when}
                  </p>
                  <h3 className="mt-2 text-2xl font-bold">{t.title}</h3>
                  <p className="text-sm text-mute">{t.place}</p>
                  <p className="mt-2 text-[0.95rem] leading-relaxed">{t.text}</p>
                </article>
              </div>
            );
          })}
          <div className="wm-token absolute top-0 left-0 size-16" aria-hidden="true">
            <div className="bob size-16 overflow-hidden rounded-full border-4 border-coral bg-plum shadow-[0_8px_0_#0d0a1d]">
              <img src={profile.portrait} alt="" className="h-full w-full object-cover" />
            </div>
          </div>
          <Coin id="map" className="left-[1960px] top-[300px]" />
        </div>
      </div>

      <ol className="wrap relative space-y-6 pb-8 motion-safe:lg:hidden">
        <span
          className="absolute top-4 bottom-4 left-[27px] w-1 rounded-full bg-[repeating-linear-gradient(#a69fca_0_6px,transparent_6px_18px)]"
          aria-hidden="true"
        />
        {timeline.map((t, i) => (
          <li key={t.when + t.title} className="wv-item relative pl-[72px]">
            <span className="pix absolute top-2 left-0 grid size-14 place-items-center rounded-2xl border-4 border-coral bg-coral text-night">
              {i + 1}
            </span>
            <article className="box p-5">
              <p className="pix text-xs text-coral">
                Level 1-{i + 1} · {t.when}
              </p>
              <h3 className="mt-2 text-2xl font-bold">{t.title}</h3>
              <p className="text-sm text-mute">{t.place}</p>
              <p className="mt-2 leading-relaxed">{t.text}</p>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
