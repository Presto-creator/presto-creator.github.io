import ScrollReveal from '../reactbits/ScrollReveal.jsx';
import { stats } from '../data.js';

export default function Manifesto() {
  return (
    <section className="manifesto section" id="about">
      <div className="wrap">
        <p className="kicker section__label">
          <span>(01)</span> About
        </p>
        <ScrollReveal
          baseOpacity={0.14}
          enableBlur
          blurStrength={5}
          baseRotation={0}
          containerClassName="manifesto__text"
          textClassName="manifesto__inner"
          wordAnimationEnd="bottom 60%"
        >
          I have been taking computers apart since I was a kid. I learned C++ from books, shipped Roblox games
          in Lua, and turned that curiosity into an honors degree in computer and electrical engineering. Today I
          build software for medical technology at Medtronic, and next I am studying artificial intelligence at
          Georgia Tech.
        </ScrollReveal>
        <dl className="facts">
          {stats.map(s => (
            <div key={s.label}>
              <dd className="serif">{s.value}</dd>
              <dt>{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
