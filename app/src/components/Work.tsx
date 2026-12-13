import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, reducedMotion } from '../lib/smooth';
import { showcase, type Showcase } from '../data';
import ProjectLinks from './ProjectLinks';
import Heading from './Heading';

function Card({ p }: { p: Showcase }) {
  return (
    <article className="proj panel group flex flex-col overflow-hidden">
      <div className="overflow-hidden bg-[#121212]">
        <img
          src={p.image}
          alt=""
          loading="lazy"
          width={800}
          height={500}
          onError={e => {
            const img = e.currentTarget;
            if (p.fallback && !img.src.endsWith(p.fallback)) img.src = p.fallback;
            else img.style.visibility = 'hidden';
          }}
          className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm font-medium text-acc">
          {p.where} · {p.when}
        </p>
        <h3 className="mt-2 text-xl leading-snug font-semibold tracking-tight">{p.title}</h3>
        <p className="mt-3 leading-relaxed text-ink/80">{p.text}</p>
        {p.points.length > 0 && (
          <ul className="mt-3 space-y-1.5">
            {p.points.map(pt => (
              <li key={pt} className="flex gap-2.5 text-sm leading-relaxed text-ink/80">
                <span className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-acc" />
                {pt}
              </li>
            ))}
          </ul>
        )}
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Built with">
          {p.tags.map(t => (
            <li key={t} className="rounded-full bg-panel-2 px-2.5 py-1 text-xs text-ink/75">
              {t}
            </li>
          ))}
        </ul>
        {p.links.length > 0 && <ProjectLinks links={p.links} className="mt-5" />}
      </div>
    </article>
  );
}

// The home page projects: current work first, then research and school.
export default function Work() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.utils.toArray<HTMLElement>('.proj').forEach(el => {
        gsap.from(el, {
          opacity: 0,
          y: 30,
          duration: 0.9,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 88%' }
        });
      });
    },
    { scope: root }
  );

  return (
    <section id="work" ref={root} className="py-20 md:py-28">
      <div className="wrap">
        <Heading
          label="Projects"
          intro="Tools I’ve built at Medtronic, my published research and a hardware senior project."
        >
          Selected projects
        </Heading>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {showcase.map(p => (
            <Card key={p.id} p={p} />
          ))}
        </div>
        <a
          href="projects.html"
          className="panel group mt-5 flex min-h-20 items-center justify-between gap-4 p-6 transition-colors hover:border-acc"
        >
          <span>
            <span className="block text-lg font-semibold">Older projects</span>
            <span className="mt-1 block text-mute">
              Class projects like the C++ car rental simulator, early Roblox and Unity games, and non-coding work.
            </span>
          </span>
          <span aria-hidden="true" className="text-2xl text-acc transition-transform group-hover:translate-x-1">
            →
          </span>
        </a>
      </div>
    </section>
  );
}
