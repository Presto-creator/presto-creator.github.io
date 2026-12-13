import { Howl } from 'howler';
import { useSyncExternalStore } from 'react';

// Sound is off until the visitor turns it on, and the choice is remembered.
// Short effects are synthesised into a WAV in the browser (no audio files to
// download) and played through Howler; the hover ticks use the Web Audio API
// directly, because they need to be instant and pitched.

type Voice = (t: number) => number;
const RATE = 22050;

function wav(seconds: number, voice: Voice): string {
  const n = Math.floor(seconds * RATE);
  const buf = new ArrayBuffer(44 + n * 2);
  const v = new DataView(buf);
  const str = (o: number, s: string) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
  str(0, 'RIFF');
  v.setUint32(4, 36 + n * 2, true);
  str(8, 'WAVEfmt ');
  v.setUint32(16, 16, true);
  v.setUint16(20, 1, true);
  v.setUint16(22, 1, true);
  v.setUint32(24, RATE, true);
  v.setUint32(28, RATE * 2, true);
  v.setUint16(32, 2, true);
  v.setUint16(34, 16, true);
  str(36, 'data');
  v.setUint32(40, n * 2, true);
  for (let i = 0; i < n; i++) {
    const s = Math.max(-1, Math.min(1, voice(i / RATE)));
    v.setInt16(44 + i * 2, s * 0x5fff, true);
  }
  let bin = '';
  const bytes = new Uint8Array(buf);
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return 'data:audio/wav;base64,' + btoa(bin);
}

const sq = (f: number, t: number) => (Math.sin(2 * Math.PI * f * t) >= 0 ? 1 : -1);
const env = (t: number, len: number) => Math.max(0, 1 - t / len) ** 2;

export type Sfx = 'click' | 'open' | 'coin' | 'whoosh' | 'start';

const recipes: Record<Sfx, [number, Voice]> = {
  click: [0.06, t => sq(1400 - t * 9000, t) * env(t, 0.06) * 0.5],
  open: [0.18, t => Math.sin(2 * Math.PI * (380 + t * 1800) * t) * env(t, 0.18) * 0.6],
  coin: [0.32, t => sq(t < 0.08 ? 988 : 1319, t) * env(t, 0.32) * 0.35],
  whoosh: [0.35, t => (Math.random() * 2 - 1) * Math.sin(Math.PI * (t / 0.35)) * 0.25],
  start: [
    0.6,
    t => {
      const notes = [523, 659, 784, 1047];
      const f = notes[Math.min(3, Math.floor(t / 0.12))];
      return sq(f, t) * env(t, 0.6) * 0.3;
    }
  ]
};

let howls: Partial<Record<Sfx, Howl>> = {};
let ctx: AudioContext | null = null;
const KEY = 'pl-sound';
let enabled = typeof localStorage !== 'undefined' && localStorage.getItem(KEY) === 'on';
const listeners = new Set<() => void>();

function ensure() {
  if (Object.keys(howls).length) return;
  howls = Object.fromEntries(
    (Object.keys(recipes) as Sfx[]).map(k => [k, new Howl({ src: [wav(...recipes[k])], volume: 0.5 })])
  );
}

export const sound = {
  get on() {
    return enabled;
  },
  set(on: boolean) {
    enabled = on;
    localStorage.setItem(KEY, on ? 'on' : 'off');
    if (on) {
      ensure();
      howls.start?.play();
    }
    listeners.forEach(l => l());
  },
  play(name: Sfx) {
    if (!enabled) return;
    ensure();
    howls[name]?.play();
  },
  // A short pitched tick, for hovers. `step` moves it up a scale.
  tick(step = 0) {
    if (!enabled) return;
    ctx ??= new AudioContext();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    const scale = [0, 2, 4, 7, 9, 12, 14, 16];
    o.type = 'triangle';
    o.frequency.value = 660 * 2 ** (scale[Math.abs(step) % scale.length] / 12);
    g.gain.setValueAtTime(0.06, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.09);
    o.connect(g).connect(ctx.destination);
    o.start();
    o.stop(ctx.currentTime + 0.1);
  }
};

export function useSound() {
  return useSyncExternalStore(
    l => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => enabled,
    () => false
  );
}
