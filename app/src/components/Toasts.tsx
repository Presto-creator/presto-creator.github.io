import { AnimatePresence, motion } from 'motion/react';
import { useGame } from '../lib/game';

export default function Toasts() {
  const { toasts } = useGame();
  return (
    <div
      className="pointer-events-none fixed right-4 bottom-24 z-[70] flex w-[min(340px,calc(100%-32px))] flex-col gap-2 md:bottom-6"
      aria-live="polite"
    >
      <AnimatePresence>
        {toasts.map(t => (
          <motion.div
            key={t.id}
            layout
            initial={{ x: 80, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 80, opacity: 0 }}
            transition={{ type: 'spring', bounce: 0.35, duration: 0.5 }}
            className="box flex items-center gap-3 !rounded-2xl p-3 pr-4"
          >
            <span
              className="grid size-10 shrink-0 place-items-center rounded-xl bg-coral text-xl text-night"
              aria-hidden="true"
            >
              ★
            </span>
            <span>
              <span className="pix block text-[0.78rem] text-coral">{t.title}</span>
              <span className="block text-sm leading-snug text-mute">{t.text}</span>
            </span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
