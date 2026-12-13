import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, reducedMotion } from '../lib/smooth';
import { profile, skills, stats, story } from '../data';
import Heading from './Heading';

// An exploded view, drawn with CSS 3D transforms: as you scroll, the portrait
// lifts off its layers like a part diagram, each layer labelled.
const layers = [
  { z: 2, label: 'Engineer', note: 'Software Engineer II, Medtronic' },
  { z: 1, label: 'Researcher', note: 'Deep learning for self-driving cars' },
  { z: 0, label: 'Mentor & organizer', note: '4 interns · hackathon lead' }
];

function Exploded() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (reducedMotion()) {
        gsap.set('.ex-stack', { rotateX: 55, rotateZ: -32 });
        gsap.set('.ex-layer', { z: (i: number) => i * 70 });
        return;
      }
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: 'top 75%', end: 'bottom 35%', scrub: 0.8 }
      });
      tl.fromTo('.ex-stack', { rotateX: 0, rotateZ: 0 }, { rotateX: 55, rotateZ: -32, ease: 'power2.inOut' })
        .fromTo('.ex-layer', { z: 0 }, { z: (i: number) => i * 70, ease: 'power2.inOut' }, 0.15)
        .from('.ex-callout', { opacity: 0, x: -16, stagger: 0.1 }, 0.5);
    },
    { scope: root }
  );

  return (
    <div ref={root} className="relative grid items-center gap-6 sm:grid-cols-[1fr_auto]">
      <div className="mx-auto aspect-square w-full max-w-[420px] [perspective:1600px]">
        <div className="ex-stack relative mx-auto mt-[14%] aspect-[4/5] w-[62%] [transform-style:preserve-3d]">
          <div
            className="ex-layer absolute inset-0 rounded-2xl border border-blue/40 bg-blue-soft [transform-style:preserve-3d]"
            style={{ zIndex: 0 }}
          >
            <div className="grid-paper h-full w-full rounded-2xl" />
          </div>
          <div className="ex-layer absolute inset-0 overflow-hidden rounded-2xl shadow-[0_30px_60px_-20px_rgb(15_23_41/.35)]">
            <img
              src={profile.portrait}
              alt={profile.portraitAlt}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="ex-layer absolute inset-0 rounded-2xl border-2 border-blue/70 bg-white/20">
            <span className="absolute top-1/2 left-1/2 h-10 w-px -translate-1/2 bg-blue" />
            <span className="absolute top-1/2 left-1/2 h-px w-10 -translate-1/2 bg-blue" />
            <span className="tag absolute bottom-3 left-3 rounded bg-white/80 px-1.5 !text-ink">PL-01</span>
          </div>
        </div>
      </div>
      <ol className="space-y-5 sm:w-56">
        {layers.map((l, i) => (
          <li key={l.label} className="ex-callout flex gap-3">
            <span className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-blue font-mono text-xs text-white">
              {i + 1}
            </span>
            <div>
              <p className="font-medium">{l.label}</p>
              <p className="text-sm text-mute">{l.note}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function About() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.utils.toArray<HTMLElement>('.cnt').forEach(el => {
        const end = Number(el.dataset.v);
        const o = { v: el.dataset.plain ? end - 6 : 0 };
        gsap.to(o, {
          v: end,
          duration: 1.5,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 92%' },
          onUpdate: () => (el.textContent = String(Math.round(o.v)))
        });
      });
      gsap.from('.story p', {
        opacity: 0,
        y: 24,
        stagger: 0.1,
        duration: 1,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.story', start: 'top 80%' }
      });
    },
    { scope: root }
  );

  return (
    <section id="about" ref={root} className="py-24 md:py-36">
      <div className="wrap">
        <Heading sheet="02" label="Exploded view" icon="gear">
          One engineer, <i>several layers.</i>
        </Heading>
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Exploded />
          <div>
            <div className="story space-y-5 text-lg leading-relaxed md:text-xl">
              {story.map((s, i) => (
                <p key={s} className={i === 0 ? 'text-2xl font-medium tracking-tight md:text-3xl' : 'text-mute'}>
                  {s}
                </p>
              ))}
            </div>
            <table className="mt-10 w-full text-left">
              <caption className="tag mb-3 text-left">Specification</caption>
              <tbody>
                {profile.education.map(e => (
                  <tr key={e.school} className="border-t border-rule align-top">
                    <th className="w-1/3 py-4 pr-4 font-normal text-mute">{e.short}</th>
                    <td className="py-4">
                      <p className="font-medium">{e.degree}</p>
                      <p className="text-sm text-mute">
                        {e.focus} · {e.when}
                      </p>
                    </td>
                  </tr>
                ))}
                {[
                  ['Languages', skills.languages],
                  ['Tools', skills.tools],
                  ['Engineering', skills.engineering]
                ].map(([k, v]) => (
                  <tr key={k as string} className="border-t border-rule align-top">
                    <th className="py-4 pr-4 font-normal text-mute">{k}</th>
                    <td className="py-4 text-sm leading-relaxed">{(v as string[]).join(', ')}</td>
                  </tr>
                ))}
                <tr className="border-t border-rule align-top">
                  <th className="py-4 pr-4 font-normal text-mute">Off the clock</th>
                  <td className="py-4 capitalize">{profile.hobbies.join(', ')}</td>
                </tr>
              </tbody>
            </table>
            <dl className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
              {stats.map(s => (
                <div key={s.label} className="sheet flex flex-col-reverse p-4">
                  <dt className="mt-1 text-xs leading-snug text-mute">{s.label}</dt>
                  <dd className="text-4xl font-semibold tracking-tight text-blue">
                    <span className="cnt" data-v={s.value} data-plain={s.plain ? '1' : undefined}>
                      {s.value}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
