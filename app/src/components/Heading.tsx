import { lazy, Suspense, useRef, type ReactNode } from 'react';
import { useGSAP } from '@gsap/react';
import { SplitText } from 'gsap/SplitText';
import { gsap, reducedMotion } from '../lib/smooth';
import type { IconName } from './LottieIcon';

gsap.registerPlugin(SplitText);
const LottieIcon = lazy(() => import('./LottieIcon'));

export default function Heading({
  sheet,
  label,
  icon,
  children
}: {
  sheet: string;
  label: string;
  icon?: IconName;
  children: ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (reducedMotion()) return;
      const split = SplitText.create('.h2', { type: 'lines', mask: 'lines', linesClass: 'split-mask' });
      gsap.from(split.lines, {
        yPercent: 100,
        duration: 1.1,
        stagger: 0.08,
        ease: 'expo.out',
        scrollTrigger: { trigger: root.current, start: 'top 82%' }
      });
      gsap.from('.hd-rule', {
        scaleX: 0,
        transformOrigin: 'left',
        duration: 1.2,
        ease: 'expo.out',
        scrollTrigger: { trigger: root.current, start: 'top 85%' }
      });
    },
    { scope: root }
  );
  return (
    <div ref={root} className="mb-12 md:mb-16">
      <div className="flex items-center gap-3">
        {icon && (
          <Suspense fallback={<span className="inline-block size-10" />}>
            <LottieIcon name={icon} />
          </Suspense>
        )}
        <span className="tag">
          Sheet {sheet} — {label}
        </span>
        <span className="hd-rule h-px flex-1 bg-rule" />
      </div>
      <h2 className="h2 mt-5 max-w-5xl">{children}</h2>
    </div>
  );
}
