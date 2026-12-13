import { lazy, Suspense, useRef } from 'react';
import { useNearView } from '../lib/useDeferred';
import Heading from './Heading';

const ChipScene = lazy(() => import('./ChipScene'));

// The fun part: a processor on a circuit board, modeled in code with Three.js.
export default function Playground() {
  const box = useRef<HTMLDivElement>(null);
  const near = useNearView(box);
  return (
    <section id="playground" className="py-20 md:py-28">
      <div className="wrap">
        <Heading
          label="Playground"
          intro="A processor on a circuit board that I modeled in code with Three.js and React Three Fiber. Move your pointer over it and watch signals run along the traces."
        >
          Something to play with
        </Heading>
        <div
          ref={box}
          className="relative h-[360px] overflow-hidden rounded-[22px] bg-[#111214] md:h-[520px]"
          aria-label="Interactive 3D model of a processor on a circuit board"
          role="img"
        >
          {near && (
            <Suspense fallback={null}>
              <div className="scene-fade absolute inset-0">
                <ChipScene />
              </div>
            </Suspense>
          )}
          <p className="pointer-events-none absolute bottom-4 left-5 text-xs font-medium tracking-wide text-white/60 uppercase">
            Three.js · React Three Fiber
          </p>
        </div>
      </div>
    </section>
  );
}
