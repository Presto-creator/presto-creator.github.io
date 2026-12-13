import { useRef, type ReactNode } from 'react';
import { useGSAP } from '@gsap/react';
import { SplitText } from 'gsap/SplitText';
import { gsap, reducedMotion } from '../lib/smooth';

gsap.registerPlugin(SplitText);

// Section label, title and an optional one-line intro. Words rise in on scroll.
export default function Heading({ label, children, intro }: { label: string; children: ReactNode; intro?: string }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (reducedMotion()) return;
      const split = SplitText.create('.h2', { type: 'words', mask: 'words', wordsClass: 'split-mask' });
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top 82%' } });
      tl.from('.kicker', { opacity: 0, x: -14, duration: 0.8 })
        .from(split.words, { yPercent: 105, duration: 1.1, stagger: 0.05, ease: 'expo.out' }, 0)
        .from('.h-intro', { opacity: 0, y: 12, duration: 0.8 }, 0.3);
    },
    { scope: root }
  );
  return (
    <div ref={root} className="mb-10 md:mb-14">
      <p className="kicker">
        <span className="h-px w-8 bg-acc" />
        {label}
      </p>
      <h2 className="h2 mt-4 max-w-4xl">{children}</h2>
      {intro && <p className="h-intro mt-5 max-w-2xl text-lg leading-relaxed text-mute">{intro}</p>}
    </div>
  );
}
