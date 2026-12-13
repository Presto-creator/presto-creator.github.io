import { useRef, type ReactNode } from 'react';
import { useGSAP } from '@gsap/react';
import { SplitText } from 'gsap/SplitText';
import { gsap, reducedMotion } from '../lib/smooth';

gsap.registerPlugin(SplitText);

export default function Heading({ stage, label, children }: { stage: string; label: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (reducedMotion()) return;
      const split = SplitText.create('.h2', { type: 'words', mask: 'words', wordsClass: 'split-mask' });
      gsap.from(split.words, {
        yPercent: 110,
        rotate: 6,
        duration: 0.9,
        stagger: 0.05,
        ease: 'back.out(1.6)',
        scrollTrigger: { trigger: root.current, start: 'top 82%' }
      });
    },
    { scope: root }
  );
  return (
    <div ref={root} className="mb-12 md:mb-14">
      <p className="label">
        <span className="rounded-md bg-coral px-1.5 py-0.5 text-night">{stage}</span> {label}
      </p>
      <h2 className="h2 mt-4 max-w-4xl">{children}</h2>
    </div>
  );
}
