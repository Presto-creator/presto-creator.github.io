import { sound, useSound } from '../lib/sound';

export default function SoundToggle({ className = '' }: { className?: string }) {
  const on = useSound();
  return (
    <button
      type="button"
      className={className}
      aria-pressed={on}
      aria-label={on ? 'Turn sound off' : 'Turn sound on'}
      onClick={() => sound.set(!on)}
    >
      <svg
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <path d="M4 9v6h4l5 4V5L8 9H4z" strokeLinejoin="round" />
        {on ? (
          <path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" strokeLinecap="round" />
        ) : (
          <path d="M16 9l5 6M21 9l-5 6" strokeLinecap="round" />
        )}
      </svg>
      <span className="sr-only">Sound</span>
    </button>
  );
}
