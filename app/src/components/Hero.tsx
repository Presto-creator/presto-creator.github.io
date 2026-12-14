import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, onAnchorClick, reducedMotion } from '../lib/smooth';
import { aiTools, profile } from '../data';

// What a recruiter should learn in the first few seconds: who, what, where,
// and how to get the résumé or reach out.
const facts = [
  { k: 'Current role', v: 'Software Engineer 2', d: 'Medtronic, full time since June 2024' },
  { k: 'Focus', v: 'CI/CD and release automation', d: 'Azure DevOps, Python, PowerShell' },
  { k: 'Research', v: 'IEEE UEMCON 2022', d: 'Deep learning for self-driving cars' },
  { k: 'Education', v: 'B.S. CompE + EE, Honors', d: 'UW–Stout · M.S. AI at Georgia Tech, 2027' }
];

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap
        .timeline({ defaults: { ease: 'expo.out', duration: 1 } })
        .from('.hero-in', { opacity: 0, y: 22, stagger: 0.08 })
        .from('.hero-photo', { opacity: 0, scale: 0.96, duration: 1.2 }, 0.15)
        .from('.fact', { opacity: 0, y: 16, stagger: 0.06, duration: 0.8 }, 0.5)
        .from('.ai-tools', { opacity: 0, y: 16, duration: 0.8 }, 0.75);
    },
    { scope: root }
  );

  return (
    <section id="top" ref={root} className="pt-28 pb-14 md:pt-36 md:pb-20">
      <div className="wrap grid items-center gap-6 md:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] md:gap-14">
        <div>
          <p className="hero-in flex items-center gap-2 text-sm text-mute">
            <span className="inline-block size-2 rounded-full bg-acc" />
            Software Engineer 2 at Medtronic · {profile.location}
          </p>
          <h1 className="hero-in mt-4 text-[clamp(2.9rem,8vw,5.6rem)] leading-[1] font-semibold tracking-[-0.03em]">
            Hi, I’m Preston<span className="text-acc">.</span>
          </h1>
          <p className="hero-in mt-6 max-w-xl text-lg leading-relaxed text-ink/80 md:text-xl">
            I’m a software engineer at Medtronic. I build the CI/CD pipelines, release automation and data tools behind
            regulated medical software, with AI coding agents in my daily workflow. I’ve published deep learning
            research at IEEE, and I start a master’s in AI at Georgia Tech in January 2027.
          </p>
          <div className="hero-in mt-8 flex flex-wrap gap-3">
            <a className="btn btn--solid" href={profile.links.resume} target="_blank" rel="noreferrer">
              View résumé ↗
            </a>
            <a className="btn" href={`mailto:${profile.email}`}>
              Email me
            </a>
            <a className="btn" href={profile.links.linkedin} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
            <a className="btn" href={profile.links.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
          </div>
          <a
            href="#journey"
            onClick={onAnchorClick}
            className="hero-in mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-mute hover:text-acc"
          >
            See my experience <span aria-hidden="true">↓</span>
          </a>
        </div>
        <figure className="hero-photo order-first w-full max-w-[150px] md:order-none md:mx-auto md:max-w-[400px]">
          <div className="overflow-hidden rounded-[22px] border md:rounded-[28px] border-ink/10 bg-panel-2 shadow-[0_20px_50px_-24px_rgb(22_24_28/0.45)]">
            <img
              src={profile.portrait}
              alt={profile.portraitAlt}
              width={483}
              height={492}
              fetchPriority="high"
              className="aspect-square w-full object-cover"
            />
          </div>
        </figure>
      </div>
      <dl className="wrap mt-14 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
        {facts.map(f => (
          <div key={f.k} className="fact panel p-5">
            <dt className="text-xs font-semibold tracking-wide text-acc uppercase">{f.k}</dt>
            <dd className="mt-2 text-lg leading-snug font-semibold">{f.v}</dd>
            <dd className="mt-1 text-sm leading-snug text-mute">{f.d}</dd>
          </div>
        ))}
      </dl>
      <div className="ai-tools wrap mt-3">
        <div className="panel flex flex-col gap-3 p-5 md:flex-row md:items-center md:gap-6">
          <div className="md:w-56 md:shrink-0">
            <p className="text-xs font-semibold tracking-wide text-acc uppercase">AI tools I use daily</p>
            <p className="mt-1 text-sm leading-snug text-mute">Agentic coding and AI assistants in my everyday work</p>
          </div>
          <ul className="flex flex-wrap gap-2" aria-label="AI tools">
            {aiTools.map(t => (
              <li key={t} className="chip">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
