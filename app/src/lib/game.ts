import { useSyncExternalStore } from 'react';
import { sound } from './sound';

// Tiny game state: hidden coins collected and achievement toasts.
export const COIN_COUNT = 5;

interface Toast {
  id: number;
  title: string;
  text: string;
}
interface State {
  coins: string[];
  unlocked: string[];
  toasts: Toast[];
}

let state: State = { coins: [], unlocked: [], toasts: [] };
const listeners = new Set<() => void>();
const emit = (next: State) => {
  state = next;
  listeners.forEach(l => l());
};
let nextId = 1;

function toast(title: string, text: string) {
  const t = { id: nextId++, title, text };
  emit({ ...state, toasts: [...state.toasts, t] });
  window.setTimeout(() => emit({ ...state, toasts: state.toasts.filter(x => x.id !== t.id) }), 3600);
}

export const game = {
  collect(id: string) {
    if (state.coins.includes(id)) return;
    sound.play('coin');
    emit({ ...state, coins: [...state.coins, id] });
    if (state.coins.length === COIN_COUNT)
      game.unlock('all-coins', 'Completionist', 'You found every hidden coin. Nice eye for detail.');
    else toast(`Coin ${state.coins.length} / ${COIN_COUNT}`, 'There are more hidden on this page.');
  },
  unlock(id: string, title: string, text: string) {
    if (state.unlocked.includes(id)) return;
    emit({ ...state, unlocked: [...state.unlocked, id] });
    sound.play('start');
    toast(`Achievement · ${title}`, text);
  }
};

export function useGame() {
  return useSyncExternalStore(
    l => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => state,
    () => state
  );
}
