import ScrollVelocity from '../reactbits/ScrollVelocity.jsx';
import { skills } from '../data.js';

export default function Skills() {
  const rowA = skills.languages.concat(skills.tools).join('  ·  ') + '  ·  ';
  const rowB = skills.engineering.concat(skills.people).join('  ✦  ') + '  ✦  ';
  return (
    <section className="skills" aria-label="Skills">
      <h2 className="sr-only">Skills</h2>
      <ScrollVelocity
        texts={[rowA, rowB]}
        velocity={42}
        numCopies={4}
        className="skills__row"
        fadeEdges
        skewWithVelocity={4}
        outlineAlternate
        draggable
      />
    </section>
  );
}
