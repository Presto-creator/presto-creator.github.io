import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, reducedMotion } from '../lib/smooth';
import { featured, type Project } from '../data';
import { sound } from '../lib/sound';
import ProjectLinks from './ProjectLinks';
import Heading from './Heading';

// Sheet 04: each project is a card you can turn over (CSS 3D). The front is
// the picture; the back is the write-up and the links.
function FlipCard({ p, i }: { p: Project; i: number }) {
  const [flipped, setFlipped] = useState(false);
  const outer = useRef<HTMLDivElement>(null);

  const tilt = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || reducedMotion()) return;
    const r = outer.current!.getBoundingClientRect();
    gsap.to(outer.current, {
      rotateY: ((e.clientX - r.left) / r.width - 0.5) * 8,
      rotateX: -((e.clientY - r.top) / r.height - 0.5) * 8,
      duration: 0.5
    });
  };
  const flip = () => {
    sound.play(flipped ? 'click' : 'open');
    setFlipped(f => !f);
  };

  return (
    <div
      className="wk-card [perspective:1200px]"
      onPointerMove={tilt}
      onPointerLeave={() => gsap.to(outer.current, { rotateX: 0, rotateY: 0, duration: 0.8 })}
    >
      <div ref={outer} className={`flip h-[460px] ${flipped ? 'is-flipped' : ''}`}>
        <div className="flip-inner">
          <div className="flip-face sheet flex flex-col overflow-hidden p-3" aria-hidden={flipped}>
            <div className="relative overflow-hidden rounded-xl bg-blue-soft">
              <img src={p.image} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />
              <span className="tag absolute top-2 left-2 rounded bg-white/90 px-1.5 !text-ink">
                No. {String(i + 1).padStart(2, '0')}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-3">
              <h3 className="text-xl leading-tight font-semibold tracking-tight">{p.title}</h3>
              {p.note && <p className="mt-1 text-sm text-blue">{p.note}</p>}
              <p className="tag mt-auto">{p.tags.join(' / ')}</p>
            </div>
            <button
              type="button"
              onClick={flip}
              tabIndex={flipped ? -1 : 0}
              className="m-1 mt-0 flex min-h-11 items-center justify-between rounded-xl bg-paper px-4 text-sm font-medium transition-colors hover:bg-blue hover:text-white"
            >
              Turn over <span aria-hidden="true">↻</span>
            </button>
          </div>
          <div className="flip-face flip-back sheet flex flex-col !border-blue p-5" aria-hidden={!flipped}>
            <p className="tag !text-blue">No. {String(i + 1).padStart(2, '0')} — notes</p>
            <h3 className="mt-2 text-lg leading-tight font-semibold">{p.title}</h3>
            <p className="mt-3 flex-1 overflow-y-auto pr-1 text-sm leading-relaxed text-mute" data-lenis-prevent>
              {p.text}
            </p>
            {!!flipped && <ProjectLinks links={p.links} className="mt-4" />}
            <button
              type="button"
              onClick={flip}
              tabIndex={flipped ? 0 : -1}
              className="mt-3 flex min-h-11 items-center justify-between rounded-xl bg-paper px-4 text-sm font-medium transition-colors hover:bg-ink hover:text-white"
            >
              Back to the front <span aria-hidden="true">↺</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Work() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.from('.wk-card', {
        rotateY: -70,
        opacity: 0,
        x: 60,
        transformPerspective: 1200,
        stagger: 0.08,
        duration: 1.1,
        ease: 'expo.out',
        clearProps: 'transform',
        scrollTrigger: { trigger: '.wk-grid', start: 'top 78%' }
      });
    },
    { scope: root }
  );

  return (
    <section id="work" ref={root} className="py-24 md:py-36">
      <div className="wrap">
        <Heading sheet="04" label="Selected parts" icon="gear">
          Selected work. <i>Turn any card over.</i>
        </Heading>
        <div className="wk-grid grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p, i) => (
            <FlipCard key={p.id} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
