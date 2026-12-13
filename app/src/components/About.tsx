import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, reducedMotion } from '../lib/smooth';
import { profile, story, timeline } from '../data';
import Heading from './Heading';

const early = timeline.filter(t => t.kind === 'early');

// The personal side: how I got into this, and what I do outside of work.
export default function About() {
  const root = useRef<HTMLElement>(null);
  const photo = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.from('.story > *', {
        opacity: 0,
        y: 18,
        stagger: 0.08,
        duration: 0.9,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.story', start: 'top 80%' }
      });
      gsap.fromTo(
        photo.current,
        { rotate: -4, y: 30 },
        {
          rotate: 2,
          y: -10,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true }
        }
      );
    },
    { scope: root }
  );

  return (
    <section id="about" ref={root} className="py-20 md:py-28">
      <div className="wrap">
        <Heading label="About me">The person behind the résumé</Heading>
        <div className="grid gap-12 md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] md:gap-16">
          <div className="mx-auto w-full max-w-[300px] md:mx-0 md:max-w-sm">
            <div
              ref={photo}
              className="rounded-[22px] border border-ink/10 bg-white p-3 pb-10 shadow-[0_18px_40px_-22px_rgb(22_24_28/0.5)]"
            >
              <img
                src={profile.candid}
                alt={profile.candidAlt}
                loading="lazy"
                width={350}
                height={467}
                className="aspect-[3/4] w-full rounded-xl object-cover"
              />
            </div>
          </div>
          <div className="story">
            {story.map(s => (
              <p key={s} className="mb-5 text-lg leading-relaxed text-ink/85 md:text-xl">
                {s}
              </p>
            ))}
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {early.map(e => (
                <li key={e.title} className="panel p-5">
                  <p className="text-sm font-medium text-acc">{e.when}</p>
                  <p className="mt-1 font-semibold">{e.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-mute">{e.text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm font-semibold tracking-wide text-mute uppercase">Outside of work</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {profile.hobbies.map(h => (
                <li key={h} className="chip">
                  {h[0].toUpperCase() + h.slice(1)}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
