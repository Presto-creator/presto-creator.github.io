import type { ProjectLink } from '../data';
import { sound } from '../lib/sound';

export default function ProjectLinks({ links, className = '' }: { links: ProjectLink[]; className?: string }) {
  if (!links.length) return <p className={`opacity-60 text-sm ${className}`}>Files not uploaded</p>;
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {links.map(l => (
        <li key={l.url + l.label}>
          <a
            className="plink"
            href={l.url}
            target={l.url.startsWith('http') ? '_blank' : undefined}
            rel="noreferrer"
            onClick={() => sound.play('click')}
          >
            {l.label} <span aria-hidden="true">↗</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
