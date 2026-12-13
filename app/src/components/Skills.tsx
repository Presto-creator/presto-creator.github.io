import { useMemo, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { AnimatePresence, motion } from 'motion/react';
import { gsap, reducedMotion } from '../lib/smooth';
import { projects, showcase, skills } from '../data';
import Heading from './Heading';

const groups: [string, string][] = [
  ['languages', 'Languages'],
  ['devops', 'DevOps & release'],
  ['data', 'Data & AI'],
  ['engineering', 'Engineering'],
  ['people', 'Practices']
];

// Which project tags count as using a skill.
const tagsFor: Record<string, string[]> = {
  Python: ['Python'],
  PowerShell: ['PowerShell'],
  'Azure DevOps': ['Azure DevOps'],
  'CI/CD pipelines': ['CI/CD', 'YAML pipelines'],
  SonarQube: ['SonarQube'],
  'JFrog Artifactory': ['JFrog Artifactory'],
  TestFlight: ['TestFlight'],
  'Method validation': ['Method validation'],
  'C++': ['C++'],
  Java: ['Java', 'JavaFX'],
  JavaScript: ['JavaScript'],
  'HTML & CSS': ['HTML', 'CSS'],
  Lua: ['Lua'],
  PyTorch: ['PyTorch'],
  'Deep learning': ['Deep learning'],
  JavaFX: ['JavaFX'],
  Arduino: ['Arduino'],
  Unity: ['Unity'],
  'Roblox Studio': ['Roblox'],
  'Data structures': ['Data structures'],
  'Embedded systems': ['Arduino', 'Robotics', 'Registers'],
  'Circuit design': ['Arduino', 'Hardware'],
  Research: ['Research'],
  Teamwork: ['Teamwork', 'Team lead']
};

// Skills as chips. Picking one lists the projects on this site that used it.
export default function Skills() {
  const root = useRef<HTMLElement>(null);
  const [pick, setPick] = useState<string | null>(null);
  const used = useMemo(() => {
    if (!pick) return [];
    const tags = tagsFor[pick] ?? [];
    const seen = new Set<string>();
    return [...showcase, ...projects].filter(p => {
      if (seen.has(p.id) || !p.tags.some(t => tags.includes(t))) return false;
      seen.add(p.id);
      return true;
    });
  }, [pick]);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.from('.chip', {
        opacity: 0,
        y: 14,
        duration: 0.6,
        stagger: 0.015,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.skill-groups', start: 'top 82%' }
      });
    },
    { scope: root }
  );

  return (
    <section id="skills" ref={root} className="py-24 md:py-32">
      <div className="wrap">
        <Heading
          label="Skills"
          intro="What I use at work and in my projects. Highlighted skills link to projects on this site; pick one to see them."
        >
          What I work with
        </Heading>
        <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
          <div className="skill-groups panel space-y-6 p-5 md:p-8">
            {groups.map(([k, label]) => (
              <div key={k} className="grid gap-3 md:grid-cols-[130px_1fr] md:items-start">
                <p className="pt-2.5 text-sm font-semibold text-ink/80">{label}</p>
                <ul className="flex flex-wrap gap-2">
                  {skills[k].map(s => {
                    const linked = s in tagsFor;
                    return (
                      <li key={s}>
                        {linked ? (
                          <button
                            type="button"
                            aria-pressed={pick === s}
                            onClick={() => setPick(p => (p === s ? null : s))}
                            className={`chip chip--link ${pick === s ? 'is-on' : ''}`}
                          >
                            {s}
                          </button>
                        ) : (
                          <span className="chip">{s}</span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
          <aside className="panel p-5 md:p-6" aria-live="polite">
            <p className="text-sm font-semibold text-ink/80">Used in</p>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={pick ?? 'none'}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                {pick ? (
                  <>
                    <p className="mt-3 text-2xl font-semibold text-acc">{pick}</p>
                    <ul className="mt-4 space-y-2">
                      {used.map(p => (
                        <li key={p.id} className="flex items-baseline gap-2 text-sm leading-snug">
                          <span className="size-1.5 shrink-0 translate-y-[-2px] rounded-full bg-acc" />
                          {p.title}
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <p className="mt-3 leading-relaxed text-mute">
                    Highlighted skills link to projects. Pick one, like <b className="text-ink">C++</b> or{' '}
                    <b className="text-ink">Deep learning</b>.
                  </p>
                )}
              </motion.div>
            </AnimatePresence>
          </aside>
        </div>
      </div>
    </section>
  );
}
