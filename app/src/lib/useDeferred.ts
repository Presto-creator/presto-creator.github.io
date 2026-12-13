import { useEffect, useState } from 'react';
import type React from 'react';

// Returns true once the page has loaded and gone quiet, or as soon as the
// visitor scrolls, taps or types. Heavy extras (the WebGL scene) wait for it,
// so the first paint and the first tap stay fast on phones.
export function useDeferredMount(delay = 2500) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let done = false;
    let timer = 0;
    let idle = 0;
    const go = () => {
      if (done) return;
      done = true;
      setReady(true);
    };
    const events = ['pointerdown', 'keydown', 'wheel', 'touchstart', 'scroll'] as const;
    events.forEach(e => window.addEventListener(e, go, { once: true, passive: true }));
    const schedule = () => {
      timer = window.setTimeout(() => {
        if ('requestIdleCallback' in window) idle = window.requestIdleCallback(go, { timeout: 2000 });
        else go();
      }, delay);
    };
    if (document.readyState === 'complete') schedule();
    else window.addEventListener('load', schedule, { once: true });
    return () => {
      done = true;
      window.clearTimeout(timer);
      if (idle && 'cancelIdleCallback' in window) window.cancelIdleCallback(idle);
      window.removeEventListener('load', schedule);
      events.forEach(e => window.removeEventListener(e, go));
    };
  }, [delay]);
  return ready;
}

// Returns true once the element comes within `margin` of the viewport, and
// stays true. Used to load the 3D scene only when someone scrolls down to it.
export function useNearView<T extends Element>(ref: React.RefObject<T | null>, margin = '400px') {
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || near) return;
    if (!('IntersectionObserver' in window)) {
      setNear(true);
      return;
    }
    const io = new IntersectionObserver(
      entries => {
        if (entries.some(e => e.isIntersecting)) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: margin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, margin, near]);
  return near;
}
