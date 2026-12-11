'use client';
import { useEffect, useRef, useState } from 'react';
import Words from '@/components/Words';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useHoverSelect } from '@/lib/useHoverSelect';
import { harmonies } from '@/lib/content';
import { MARK_PATH, MARK_VIEWBOX } from '@/lib/markPath';
import { openDialog } from '@/lib/bus';

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Sectors of the knot, from its centre (262,300), one per lobe: people (top), nature (lower left), god (lower right).
const WEDGES = {
  people: '262,300 512,156 512,0 0,0 0,149',
  nature: '262,300 0,149 0,512 262,512',
  god: '262,300 262,512 512,512 512,156',
};
// Direction each photo is revealed from, following its lobe.
const FROM = {
  people: 'inset(0% 0% 100% 0%)',
  nature: 'inset(0% 100% 0% 0%)',
  god: 'inset(0% 0% 0% 100%)',
};

export default function About() {
  const root = useRef(null);
  const outline = useRef(null);
  const fill = useRef(null);
  const [active, setActive] = useState('people');
  const [shown, setShown] = useState(['people']);
  const touched = useRef(false);
  const reduce = useRef(false);

  // Draw the knot once when the section comes into view.
  useGSAP(
    () => {
      reduce.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const path = outline.current;
      const len = path.getTotalLength();
      if (reduce.current) {
        gsap.set(fill.current, { opacity: 1 });
        gsap.set(path, { opacity: 0 });
        return;
      }
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      gsap.set(fill.current, { opacity: 0 });
      const tl = gsap.timeline({ paused: true });
      tl.to(path, { strokeDashoffset: 0, duration: 1.4, ease: 'power1.inOut' })
        .to(fill.current, { opacity: 1, duration: 0.6, ease: 'sine.out' }, '-=0.3')
        .to(path, { opacity: 0, duration: 0.4 }, '<');
      ScrollTrigger.create({ trigger: root.current, start: 'top 70%', once: true, onEnter: () => tl.play() });
      // Failsafe: never leave the knot undrawn.
      const t = setTimeout(() => tl.progress() === 0 && root.current?.getBoundingClientRect().top < innerHeight && tl.play(), 2000);
      return () => clearTimeout(t);
    },
    { scope: root }
  );

  // Auto-advance through the three harmonies until the visitor chooses one.
  useEffect(() => {
    let visible = false;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.4 });
    io.observe(root.current);
    const id = setInterval(() => {
      if (touched.current || !visible || document.hidden) return;
      setActive((a) => harmonies[(harmonies.findIndex((h) => h.id === a) + 1) % harmonies.length].id);
    }, 6000);
    return () => { clearInterval(id); io.disconnect(); };
  }, []);

  // Reveal the incoming photo from its lobe's direction.
  useEffect(() => {
    setShown((s) => (s[s.length - 1] === active ? s : [...s.slice(-1), active]));
  }, [active]);
  useEffect(() => {
    const el = root.current.querySelector(`[data-photo="${shown[shown.length - 1]}"]`);
    if (!el || shown.length < 2) return;
    if (reduce.current) {
      gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.5 });
      return;
    }
    gsap.fromTo(el, { clipPath: FROM[shown[shown.length - 1]] }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'power3.inOut' });
  }, [shown]);

  const choose = (id) => {
    touched.current = true;
    setActive(id);
  };
  const hoverSel = useHoverSelect(choose);

  const current = harmonies.find((h) => h.id === active);

  return (
    <section id="about" className="panel panel--paper about" ref={root} aria-labelledby="about-title">
      <div className="panel__body about__grid">
        <div className="about__text">
          <h2 id="about-title" data-reveal="words"><Words>Pranasanti means “graceful breath”</Words></h2>
          <p data-reveal>
            Pranasanti is founded on the uniquely Balinese philosophy of Tri Hita Karana, “three causes of
            well-being”: harmony among people, harmony with nature and the environment, and harmony with God. These
            three principles guide Balinese life, from daily rituals to architecture, and are the core of our ethos.
          </p>

          <div className="knot" data-reveal>
            <div className="knot__art">
              <svg viewBox={MARK_VIEWBOX} className="knot__svg" role="img" aria-label="The Pranasanti triquetra, three interlaced lobes">
                <defs>
                  {Object.entries(WEDGES).map(([id, pts]) => (
                    <clipPath id={`wedge-${id}`} key={id}>
                      <polygon points={pts} />
                    </clipPath>
                  ))}
                </defs>
                <g ref={fill}>
                  <path d={MARK_PATH} fill="var(--blue)" fillRule="evenodd" />
                  {harmonies.map((h) => (
                    <path
                      key={h.id}
                      d={MARK_PATH}
                      fillRule="evenodd"
                      clipPath={`url(#wedge-${h.id})`}
                      className={`knot__lit ${active === h.id ? 'is-on' : ''}`}
                    />
                  ))}
                </g>
                <path ref={outline} d={MARK_PATH} fill="none" stroke="var(--blue)" strokeWidth="2.2" />
                {harmonies.map((h) => (
                  <polygon
                    key={h.id}
                    points={WEDGES[h.id]}
                    className="knot__hit"
                    onClick={() => choose(h.id)}
                    {...hoverSel(h.id)}
                  />
                ))}
              </svg>
            </div>
            <div className="knot__controls" role="group" aria-label="Tri Hita Karana, three harmonies">
              {harmonies.map((h) => (
                <button
                  key={h.id}
                  type="button"
                  className={`knot__btn ${active === h.id ? 'is-on' : ''}`}
                  aria-pressed={active === h.id}
                  onClick={() => choose(h.id)}
                  {...hoverSel(h.id)}
                >
                  {h.label}
                </button>
              ))}
              <p className="knot__line" aria-live="polite">{current.line}</p>
            </div>
          </div>

          <p className="about__founded" data-reveal>
            Pranasanti was founded, and is run, by Luh Manis, a Jero priestess from the Kintamani area.
          </p>
        </div>

        <div className="about__visual">
          <div className="about__photo frame frame--lobe" data-reveal="image" data-dir="up">
            {harmonies.map((h) => (
              <img
                key={h.id}
                data-photo={h.id}
                src={h.img}
                alt={active === h.id ? h.alt : ''}
                aria-hidden={active !== h.id}
                style={{ objectPosition: h.pos, zIndex: shown[shown.length - 1] === h.id ? 2 : shown.includes(h.id) ? 1 : 0 }}
                loading="lazy"
              />
            ))}
            <i className="curtain" aria-hidden="true" />
          </div>
          <button type="button" className="about__film frame frame--circle hover-zoom" onClick={() => openDialog('film')} data-reveal="image" data-dir="left">
            <img src="/img/film-poster.webp" alt="" loading="lazy" />
            <span className="about__play" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
            </span>
            <span className="about__film-label">Watch the film</span>
            <i className="curtain" aria-hidden="true" />
          </button>
          <figure className="about__quote" data-reveal>
            <blockquote>
              I am driven to share my passion for the nature, culture and spirituality of Bali with Western visitors.
              I want to show people this magical island and help them to understand just how special it is.
            </blockquote>
            <figcaption>Luh Manis</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
