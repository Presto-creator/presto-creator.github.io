import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../lib/smooth.js';
import ProjectLinks from './ProjectLinks.jsx';
import { featured } from '../data.js';

// Desktop: the gallery pins and the featured projects glide past sideways,
// each image easing inside its frame. Phone: cards reveal with a clip wipe.
export default function Gallery() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 960px) and (prefers-reduced-motion: no-preference)', () => {
        const track = root.current.querySelector('.gallery__track');
        const dist = () => track.scrollWidth - window.innerWidth;
        const tween = gsap.to(track, {
          x: () => -dist(),
          ease: 'none',
          scrollTrigger: {
            trigger: root.current.querySelector('.gallery__pin'),
            pin: true,
            scrub: 0.7,
            start: 'top top',
            end: () => `+=${dist()}`,
            invalidateOnRefresh: true
          }
        });
        gsap.utils.toArray('.slide', root.current).forEach(slide => {
          gsap.fromTo(
            slide.querySelector('img'),
            { xPercent: -12 },
            {
              xPercent: 12,
              ease: 'none',
              scrollTrigger: { trigger: slide, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true }
            }
          );
        });
        gsap.to('.gallery__bar i', {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: root.current.querySelector('.gallery__pin'),
            start: 'top top',
            end: () => `+=${dist()}`,
            scrub: true
          }
        });
      });
      mm.add('(max-width: 959px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray('.slide', root.current).forEach(slide => {
          gsap.from(slide.querySelector('.slide__media'), {
            clipPath: 'inset(0% 0% 100% 0% round 20px)',
            duration: 1.2,
            ease: 'expo.out',
            scrollTrigger: { trigger: slide, start: 'top 82%' }
          });
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section className="gallery" id="work" ref={root}>
      <div className="gallery__pin">
        <div className="wrap gallery__head">
          <p className="kicker section__label">
            <span>(03)</span> Selected work
          </p>
          <h2 className="h2">
            The latest <em>&amp; greatest.</em>
          </h2>
          <span className="gallery__bar" aria-hidden="true">
            <i />
          </span>
        </div>
        <ol className="gallery__track">
          {featured.map((p, i) => (
            <li className="slide" key={p.id}>
              <div className="slide__media">
                <img src={p.image} alt={`${p.title} preview`} loading="lazy" />
                <span className="slide__no serif">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <div className="slide__body">
                <p className="kicker">{p.tags.join(' · ')}</p>
                <h3 className="serif">{p.title}</h3>
                {p.note && <p className="kicker slide__note">{p.note}</p>}
                <p className="slide__text">{p.text}</p>
                <ProjectLinks links={p.links} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
