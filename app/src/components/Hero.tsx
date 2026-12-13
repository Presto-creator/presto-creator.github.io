import { useEffect, useRef, useState } from 'react';
import { onAnchorClick, reducedMotion } from '../lib/smooth';
import { profile } from '../data';
import { sound } from '../lib/sound';
import { onChange } from '@theatre/core';
import { createIntro, LENGTH } from '../lib/theatre';

type Intro = ReturnType<typeof createIntro>;
let intro: Intro | null = null;

// Sheet 01: the name drawn as a technical drawing. Theatre.js plays the
// opening; the small transport bar under it replays or scrubs that sequence.
export default function Hero() {
  const frame = useRef<SVGRectElement>(null);
  const name = useRef<HTMLHeadingElement>(null);
  const dimTop = useRef<HTMLDivElement>(null);
  const dimSide = useRef<HTMLDivElement>(null);
  const portrait = useRef<HTMLDivElement>(null);
  const block = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    intro ??= createIntro();
    const { objects: o, sheet, project } = intro;
    const offs = [
      o.Frame.onValuesChange(v => frame.current && (frame.current.style.strokeDashoffset = String(1 - v.draw))),
      o.Name.onValuesChange(v => {
        if (!name.current) return;
        name.current.style.transform = `translateY(${v.y}%)`;
        name.current.style.filter = v.blur > 0.05 ? `blur(${v.blur}px)` : 'none';
      }),
      o.DimTop.onValuesChange(v => dimTop.current && (dimTop.current.style.transform = `scaleX(${v.grow})`)),
      o.DimSide.onValuesChange(v => dimSide.current && (dimSide.current.style.transform = `scaleY(${v.grow})`)),
      o.Portrait.onValuesChange(v => {
        if (!portrait.current) return;
        portrait.current.style.clipPath = `inset(${(1 - v.reveal) * 100}% 0 0 0)`;
        portrait.current.style.transform = `rotate(${v.tilt}deg)`;
      }),
      o.Block.onValuesChange(v => {
        if (!block.current) return;
        block.current.style.opacity = String(v.fade);
        block.current.style.transform = `translateY(${v.y}px)`;
      }),
      o.Copy.onValuesChange(v => copy.current && (copy.current.style.opacity = String(v.fade)))
    ];
    const offPos = onChange(sheet.sequence.pointer.position, p => setPos(Math.round(p * 50) / 50));
    if (reducedMotion()) {
      sheet.sequence.position = LENGTH;
    } else {
      sheet.sequence.position = 0;
      project.ready.then(() => play(0.35));
    }
    return () => {
      offs.forEach(f => f());
      offPos();
    };
  }, []);

  const play = (delay = 0) => {
    if (!intro) return;
    const seq = intro.sheet.sequence;
    seq.position = 0;
    setPlaying(true);
    window.setTimeout(() => {
      seq.play({ rate: 1 }).then(() => setPlaying(false));
    }, delay * 1000);
  };

  const scrub = (v: number) => {
    if (!intro) return;
    intro.sheet.sequence.pause();
    setPlaying(false);
    intro.sheet.sequence.position = v;
  };

  return (
    <section id="top" className="grid-paper relative overflow-hidden pt-24 pb-14 md:pt-28">
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-end lg:gap-14">
        <div>
          <p className="tag">Sheet 01 — General arrangement</p>
          <div className="relative mt-14 pr-10 md:mt-16 md:pr-14">
            <div
              ref={dimTop}
              className="absolute -top-9 right-10 left-0 origin-left md:right-14"
              style={{ transform: 'scaleX(0)' }}
            >
              <div className="relative h-px bg-blue">
                <span className="absolute -top-[4px] left-0 h-[9px] w-px bg-blue" />
                <span className="absolute -top-[4px] right-0 h-[9px] w-px bg-blue" />
              </div>
              <p className="tag mt-1.5 !text-blue">
                {profile.role} · {profile.company}
              </p>
            </div>
            <div
              ref={dimSide}
              className="absolute top-0 right-0 bottom-0 hidden w-10 origin-top md:block"
              style={{ transform: 'scaleY(0)' }}
            >
              <div className="absolute top-0 bottom-0 left-4 w-px bg-blue" />
              <span className="absolute top-0 left-[11px] h-px w-[9px] bg-blue" />
              <span className="absolute bottom-0 left-[11px] h-px w-[9px] bg-blue" />
              <p className="tag absolute top-1/2 left-7 origin-left -translate-y-1/2 rotate-90 whitespace-nowrap !text-blue">
                CompE + EE · Honors
              </p>
            </div>
            <div className="overflow-hidden pb-2">
              <h1
                ref={name}
                className="text-[clamp(3.6rem,12.5vw,10.6rem)] leading-[0.84] font-semibold tracking-[-0.055em]"
                style={{ transform: 'translateY(110%)' }}
              >
                Preston
                <br />
                Leigh<span className="text-blue">.</span>
              </h1>
            </div>
          </div>
          <div ref={copy} className="mt-8 max-w-xl" style={{ opacity: 0 }}>
            <p className="text-xl leading-relaxed text-mute md:text-2xl">
              I build software for medical technology at Medtronic. I’m an honors computer &amp; electrical engineer,
              and next I’m studying <span className="text-ink">AI at Georgia Tech</span>.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#work" className="btn btn--blue" onClick={e => (sound.play('open'), onAnchorClick(e))}>
                See the work ↓
              </a>
              <a href="#contact" className="btn" onClick={onAnchorClick}>
                Say hello
              </a>
            </div>
          </div>
        </div>

        <div className="mx-auto w-full max-w-md lg:mx-0">
          <div className="relative">
            <svg
              className="pointer-events-none absolute -inset-3 h-[calc(100%+24px)] w-[calc(100%+24px)] overflow-visible"
              aria-hidden="true"
            >
              <rect
                ref={frame}
                x="1"
                y="1"
                rx="18"
                style={{ width: 'calc(100% - 2px)', height: 'calc(100% - 2px)' }}
                fill="none"
                stroke="var(--color-blue)"
                strokeWidth="1.5"
                pathLength={1}
                strokeDasharray="1"
                strokeDashoffset="1"
              />
            </svg>
            <div
              ref={portrait}
              className="overflow-hidden rounded-2xl bg-blue-soft"
              style={{ clipPath: 'inset(100% 0 0 0)' }}
            >
              <img
                src={profile.portrait}
                alt={profile.portraitAlt}
                className="aspect-[4/5] w-full object-cover"
                fetchPriority="high"
              />
            </div>
            <span className="tag absolute -bottom-8 left-0">Fig. 1 — The engineer</span>
          </div>
          <div ref={block} className="sheet mt-14 grid grid-cols-2 text-sm" style={{ opacity: 0 }}>
            {[
              ['Drawn by', 'P. Leigh'],
              ['Based in', profile.location],
              ['Checked', 'UW–Stout, 2024'],
              ['Next rev', 'Georgia Tech · AI'],
              ['Scale', '1 : 1'],
              ['Status', 'Open to talk']
            ].map(([k, v], i) => (
              <div key={k} className={`px-4 py-3 ${i % 2 ? '' : 'border-r'} ${i < 4 ? 'border-b' : ''} border-rule`}>
                <p className="tag !text-[0.66rem]">{k}</p>
                <p className="mt-0.5 font-medium">{v}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="wrap mt-12 flex items-center gap-4">
        <button
          type="button"
          onClick={() => (sound.play('click'), play())}
          className="grid size-11 shrink-0 place-items-center rounded-full border border-ink transition-colors hover:bg-ink hover:text-paper"
          aria-label="Replay the intro"
        >
          {playing ? '❚❚' : '↺'}
        </button>
        <label className="flex flex-1 items-center gap-3">
          <span className="tag hidden sm:inline">intro.sequence</span>
          <input
            type="range"
            min={0}
            max={LENGTH}
            step={0.01}
            value={pos}
            onChange={e => scrub(Number(e.target.value))}
            className="h-11 flex-1 cursor-pointer accent-[var(--color-blue)]"
            aria-label="Scrub the intro animation"
          />
          <span className="tag w-14 text-right tabular-nums">{pos.toFixed(2)}s</span>
        </label>
      </div>
    </section>
  );
}
