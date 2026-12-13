import { AnimatePresence, motion } from 'motion/react';
import { game, useGame } from '../lib/game';

// A hidden coin. Tap it to collect; collect all five for an achievement.
export default function Coin({ id, className = '' }: { id: string; className?: string }) {
  const { coins } = useGame();
  const got = coins.includes(id);
  return (
    <AnimatePresence>
      {!got && (
        <motion.button
          type="button"
          aria-label="Collect a hidden coin"
          onClick={() => game.collect(id)}
          className={`absolute z-10 grid size-12 place-items-center [perspective:300px] ${className}`}
          exit={{ y: -60, opacity: 0, scale: 1.4, transition: { duration: 0.5 } }}
        >
          <span className="coin bob relative block">
            <i />
            <i />
            <b>P</b>
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
