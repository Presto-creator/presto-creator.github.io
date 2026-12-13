import { useRef, type ReactNode } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, reducedMotion } from '../lib/smooth';

// Section label, title and an optional one-line intro, eased in on scroll.
export default function Heading({ label, children, intro }: { label: string; children: ReactNode; intro?: string }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.from(root.current!.children, {
        opacity: 0,
        y: 16,
        stagger: 0.08,
        duration: 0.9,
        ease: 'expo.out',
        scrollTrigger: { trigger: root.current, start: 'top 85%' }
      });
    },
    { scope: root }
  );
  return (
    <div ref={root} className="mb-8 md:mb-12">
      <p className="kicker">{label}</p>
      <h2 className="h2 mt-3 max-w-3xl">{children}</h2>
      {intro && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-mute">{intro}</p>}
    </div>
  );
}
