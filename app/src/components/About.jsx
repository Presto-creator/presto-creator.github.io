import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, reducedMotion } from '../lib/smooth.js';
import ScrollReveal from '../reactbits/ScrollReveal.jsx';
import CountUp from '../reactbits/CountUp.jsx';
import { profile, story, stats } from '../data.js';

export default function About() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.from('.about__portrait', {
        clipPath: 'inset(100% 0% 0% 0% round 28px)',
        duration: 1.4,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.about__portrait', start: 'top 80%' }
      });
      gsap.to('.about__portrait img', {
        yPercent: -10,
        ease: 'none',
        scrollTrigger: { trigger: '.about__portrait', start: 'top bottom', end: 'bottom top', scrub: true }
      });
      gsap.from('.about__story p, .chips li', {
        y: 24,
        opacity: 0,
        stagger: 0.06,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.about__story', start: 'top 80%' }
      });
      gsap.from('.stat', {
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.stats', start: 'top 85%' }
      });
    },
    { scope: root }
  );

  return (
    <section className="about section" id="about" ref={root}>
      <div className="wrap">
        <p className="eyebrow mono">
          <span>[ 01 ]</span> Who I am
        </p>
        <ScrollReveal
          baseOpacity={0.12}
          enableBlur
          baseRotation={2}
          blurStrength={6}
          containerClassName="about__statement"
          textClassName="about__statement-text"
          wordAnimationEnd="bottom 55%"
        >
          I started taking computers apart as a kid and never stopped. Now I build software that helps
          medical technology work, and I am going deeper into AI.
        </ScrollReveal>

        <div className="about__grid">
          <figure className="about__portrait">
            <img src={profile.portrait} alt={profile.portraitAlt} loading="lazy" />
            <figcaption className="mono">PL · Minnesota</figcaption>
          </figure>
          <div className="about__story">
            {story.map(p => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
            <p className="mono about__label">Off the clock</p>
            <ul className="chips">
              {profile.hobbies.map(h => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
        </div>

        <dl className="stats">
          {stats.map(s => (
            <div className="stat" key={s.label}>
              <dt className="mono">{s.label}</dt>
              <dd>
                <CountUp to={s.value} from={s.plain ? s.value - 8 : 0} duration={1.8} separator="" />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
