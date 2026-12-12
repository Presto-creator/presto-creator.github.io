import CurvedLoop from '../reactbits/CurvedLoop.jsx';
import { allSkills } from '../data.js';

export default function Loop() {
  return (
    <section className="loop" aria-label="Skills">
      <h2 className="sr-only">Skills: {allSkills.join(', ')}</h2>
      <div aria-hidden="true">
        <CurvedLoop
          marqueeText={allSkills.join(' ✳ ') + ' ✳ '}
          speed={1.2}
          curveAmount={180}
          fontSize={84}
          fontWeight={400}
          className="loop__text"
          interactive
          edgeFade={0.15}
          scrollBoost={0.6}
        />
      </div>
    </section>
  );
}
