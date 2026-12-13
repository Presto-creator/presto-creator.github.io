import { useRef, type ReactNode } from 'react';
import { useGSAP } from '@gsap/react';
import { SplitText } from 'gsap/SplitText';
import { gsap, reducedMotion } from '../lib/smooth';

gsap.registerPlugin(SplitText);

// Section label + title. Words rise out of a mask as the heading scrolls in.
export default function Heading({ n, label, children }: { n: string; label: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (reducedMotion()) return;
      const split = SplitText.create('.h2', { type: 'words', mask: 'words', wordsClass: 'split-mask' });
      gsap.from(split.words, {
        yPercent: 105,
        duration: 1.1,
        stagger: 0.05,
        ease: 'expo.out',
        scrollTrigger: { trigger: root.current, start: 'top 82%' }
      });
      gsap.from('.kicker', {
        opacity: 0,
        x: -14,
        duration: 0.8,
        scrollTrigger: { trigger: root.current, start: 'top 85%' }
      });
    },
    { scope: root }
  );
  return (
    <div ref={root} className="mb-12 md:mb-16">
      <p className="kicker">
        <b>{n}</b>
        <span className="h-px w-8 bg-white/20" />
        {label}
      </p>
      <h2 className="h2 mt-4 max-w-4xl">{children}</h2>
    </div>
  );
}
