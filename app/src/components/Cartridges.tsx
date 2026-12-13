import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { AnimatePresence, motion } from 'motion/react';
import { gsap, reducedMotion } from '../lib/smooth';
import { featured } from '../data';
import { sound } from '../lib/sound';
import ProjectLinks from './ProjectLinks';
import Heading from './Heading';
import Coin from './Coin';

// Stage 1-3: projects as game cartridges. Drag or swipe the shelf, tap a
// cartridge to load it into the console screen above.
export default function Cartridges() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(0);
  const p = featured[cur];

  const load = (i: number) => {
    const n = (i + featured.length) % featured.length;
    if (n === cur) return;
    sound.play('open');
    setCur(n);
  };

  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.from('.cart', {
        y: 80,
        opacity: 0,
        rotate: () => gsap.utils.random(-8, 8),
        stagger: 0.06,
        duration: 0.8,
        ease: 'back.out(1.6)',
        scrollTrigger: { trigger: '.shelf', start: 'top 85%' }
      });
      gsap.from('.screen', {
        scale: 0.92,
        opacity: 0,
        duration: 1,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.screen', start: 'top 80%' }
      });
    },
    { scope: root }
  );

  return (
    <section id="work" ref={root} className="relative py-24 md:py-32">
      <div className="wrap">
        <Heading stage="1-3" label="Cartridges">
          Pick a cartridge, <mark>press play.</mark>
        </Heading>

        <div className="screen box relative overflow-hidden p-3 md:p-4" aria-live="polite">
          <Coin id="work" className="top-5 right-5" />
          <div className="grid gap-5 rounded-[14px] bg-deep p-4 md:grid-cols-[1.15fr_1fr] md:p-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={p.id}
                className="relative overflow-hidden rounded-xl bg-plum-2"
                initial={{ opacity: 0, scale: 1.06, filter: 'brightness(3) saturate(0)' }}
                animate={{ opacity: 1, scale: 1, filter: 'brightness(1) saturate(1)' }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45 }}
              >
                <img src={p.image} alt="" className="aspect-[16/10] w-full object-cover" />
                <span className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(transparent_0_3px,rgb(0_0_0/.18)_3px_4px)]" />
              </motion.div>
            </AnimatePresence>
            <AnimatePresence mode="wait">
              <motion.div
                key={p.id}
                className="flex flex-col"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35 }}
              >
                <p className="pix text-xs text-coral">
                  Now playing · {String(cur + 1).padStart(2, '0')}/{String(featured.length).padStart(2, '0')}
                </p>
                <h3 className="mt-2 text-3xl leading-tight font-bold">{p.title}</h3>
                {p.note && <p className="text-sm text-coral">{p.note}</p>}
                <p className="mt-3 leading-relaxed text-mute">{p.text}</p>
                <p className="pix mt-3 text-xs text-mute">{p.tags.join(' · ')}</p>
                <ProjectLinks links={p.links} className="mt-4" />
                <div className="mt-auto flex gap-2 pt-5">
                  <button
                    type="button"
                    className="gbtn gbtn--ghost !min-h-11 !px-4"
                    onClick={() => load(cur - 1)}
                    aria-label="Previous project"
                  >
                    ◀
                  </button>
                  <button
                    type="button"
                    className="gbtn gbtn--ghost !min-h-11 !px-4"
                    onClick={() => load(cur + 1)}
                    aria-label="Next project"
                  >
                    ▶
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div ref={track} className="shelf mt-10 overflow-hidden">
        <motion.ul
          className="flex w-max cursor-grab gap-4 px-[max(18px,calc((100vw-1220px)/2))] pb-6 active:cursor-grabbing"
          drag="x"
          dragConstraints={track}
          dragElastic={0.12}
          aria-label="Project cartridges"
        >
          {featured.map((f, i) => (
            <li key={f.id} className="cart">
              <motion.button
                type="button"
                onClick={() => load(i)}
                onPointerEnter={() => sound.tick(i)}
                whileHover={{ y: -10, rotate: -2 }}
                whileTap={{ scale: 0.96 }}
                animate={{ y: i === cur ? -16 : 0 }}
                className={`relative block w-[200px] rounded-t-2xl rounded-b-md p-2.5 pt-5 text-left shadow-[0_8px_0_#0d0a1d] transition-colors ${i === cur ? 'bg-coral text-night' : 'bg-plum-2'}`}
                aria-pressed={i === cur}
              >
                <span className="absolute top-1.5 left-1/2 h-1.5 w-16 -translate-x-1/2 rounded-full bg-black/25" />
                <span className="block overflow-hidden rounded-lg">
                  <img
                    src={f.image}
                    alt=""
                    loading="lazy"
                    draggable={false}
                    className="aspect-[4/3] w-full object-cover"
                  />
                </span>
                <span className="mt-2 line-clamp-2 block min-h-[2.6em] text-sm leading-tight font-semibold">
                  {f.title}
                </span>
                <span className="pix mt-1 block text-[0.65rem] opacity-70">No. {String(i + 1).padStart(2, '0')}</span>
              </motion.button>
            </li>
          ))}
        </motion.ul>
      </div>
      <p className="pix wrap text-xs text-mute">◀ drag the shelf ▶</p>
    </section>
  );
}
