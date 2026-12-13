import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window {
    __lenis?: Lenis | null;
  }
}

export const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let lenis: Lenis | null = null;
export const getLenis = () => lenis;

// Lenis drives the scroll, GSAP's ticker drives Lenis, and ScrollTrigger
// listens to Lenis, so every scroll animation stays in step.
export function useSmoothScroll() {
  useEffect(() => {
    if (reducedMotion()) return undefined;
    lenis = new Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis?.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis?.destroy();
      lenis = null;
      window.__lenis = null;
    };
  }, []);
}

// Smooth-scrolls to an in-page anchor, falling back to the browser.
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: 0, duration: 1.4 });
  else el.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth' });
}

export function onAnchorClick(e: React.MouseEvent<HTMLAnchorElement>) {
  const href = e.currentTarget.getAttribute('href') || '';
  if (!href.startsWith('#')) return;
  e.preventDefault();
  scrollToId(href.slice(1));
  history.replaceState(null, '', href);
}

// After first paint, jump to the section the address names (old page links
// land on #about, #modern, #first or #other).
export function useInitialHash() {
  useEffect(() => {
    const key = window.location.hash.slice(1);
    if (!key) return;
    const target = ['modern', 'first', 'other'].includes(key) ? 'archive' : key;
    const t = window.setTimeout(() => {
      const el = document.getElementById(target);
      if (!el) return;
      if (lenis) lenis.scrollTo(el, { immediate: true });
      else el.scrollIntoView();
      ScrollTrigger.refresh();
    }, 350);
    return () => window.clearTimeout(t);
  }, []);
}

export { gsap, ScrollTrigger };
