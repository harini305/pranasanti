'use client';
import { useEffect, useRef, useState } from 'react';
import Words from '@/components/Words';
import gsap from 'gsap';
import { experiences } from '@/lib/content';
import { setTopic } from '@/lib/bus';
import { useHoverSelect } from '@/lib/useHoverSelect';

// Each slot of the mosaic arrives from its own side when the tab changes.
const FROM = ['inset(100% 0% 0% 0%)', 'inset(0% 0% 0% 100%)', 'inset(0% 100% 0% 0%)'];
const SLOTS = ['tall', 'wide', 'round'];

export default function Experiences() {
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState(null);
  const root = useRef(null);
  const card = useRef(null);
  const tabs = useRef([]);
  const first = useRef(true);

  // Warm a tab's photos only when the visitor reaches for it (the swap also waits for decode).
  const warmed = useRef(new Set());
  const warm = (i) => {
    if (warmed.current.has(i)) return;
    warmed.current.add(i);
    experiences[i].imgs.forEach((im) => { const img = new Image(); img.src = im.src; });
  };

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const incoming = [...root.current.querySelectorAll('[data-layer="in"]')];
    gsap.killTweensOf(incoming);
    // Hold the new photos closed (the old ones stay visible) until they are decoded.
    if (reduce) gsap.set(incoming, { opacity: 0 });
    else incoming.forEach((el, i) => gsap.set(el, { clipPath: FROM[i] }));
    let live = true;
    Promise.all(incoming.map((el) => el.decode().catch(() => {}))).then(() => {
      if (!live) return;
      if (reduce) {
        gsap.to(incoming, { opacity: 1, duration: 0.4 });
      } else {
        incoming.forEach((el, i) => {
          gsap.to(el, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.7, ease: 'power3.inOut', delay: i * 0.08 });
        });
      }
    });
    gsap.fromTo(card.current, { opacity: 0, y: reduce ? 0 : 10 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' });
    return () => { live = false; };
  }, [active]);

  const choose = (i) => {
    if (i === active) return;
    setPrev(active);
    setActive(i);
  };
  const hoverSel = useHoverSelect(choose);
  const onKey = (e, i) => {
    const n = experiences.length;
    let j = null;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') j = (i + 1) % n;
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') j = (i - 1 + n) % n;
    if (e.key === 'Home') j = 0;
    if (e.key === 'End') j = n - 1;
    if (j !== null) { e.preventDefault(); choose(j); tabs.current[j]?.focus(); }
  };

  const x = experiences[active];
  const old = prev !== null ? experiences[prev] : null;
  return (
    <section id="experiences" className="panel panel--paper exp" ref={root} aria-labelledby="exp-title">
      <div className="panel__body exp__grid">
        <div className="exp__side">
          <h2 id="exp-title" data-reveal="words"><Words>Retreats & experiences</Words></h2>
          <p className="exp__intro" data-reveal>
            Personalised retreats with Luh Manis, support for your own retreat, and small Balinese experiences in
            our garden and the highlands.
          </p>
          <div className="exp__tabs" data-reveal="stagger" role="tablist" aria-label="Retreats and experiences" aria-orientation="vertical">
            {experiences.map((e, i) => (
              <button
                key={e.id}
                ref={(el) => (tabs.current[i] = el)}
                type="button"
                role="tab"
                id={`exp-tab-${e.id}`}
                aria-selected={active === i}
                aria-controls="exp-panel"
                tabIndex={active === i ? 0 : -1}
                className={`exp__tab ${active === i ? 'is-active' : ''}`}
                onClick={() => choose(i)}
                {...hoverSel(i)}
                onPointerEnter={() => warm(i)}
                onFocus={() => warm(i)}
                onKeyDown={(ev) => onKey(ev, i)}
              >
                {e.tab}
              </button>
            ))}
          </div>
        </div>

        <div className="exp__stage" id="exp-panel" role="tabpanel" aria-labelledby={`exp-tab-${x.id}`}>
          {SLOTS.map((slot, i) => {
            const photo = (
              <div className={`exp__photo frame ${slot === 'tall' ? 'frame--lobe' : ''} ${slot === 'round' ? 'frame--circle' : ''} hover-zoom`} data-reveal="image" data-dir={['up', 'left', 'right'][i]}>
                {old && (
                  <img key={`o-${old.id}`} data-layer="out" src={old.imgs[i].src} alt="" aria-hidden="true" style={{ objectPosition: old.imgs[i].pos || '50% 50%' }} />
                )}
                <img key={`i-${x.id}`} data-layer="in" src={x.imgs[i].src} alt={x.imgs[i].alt} style={{ objectPosition: x.imgs[i].pos || '50% 50%' }} loading="lazy" />
                <i className="curtain" aria-hidden="true" />
              </div>
            );
            return <div key={slot} className={`exp__slot exp__slot--${slot}`}>{photo}</div>;
          })}
          <div className="exp__card" ref={card} data-reveal>
            <h3>{x.title}</h3>
            <p>{x.text}</p>
            <ul className="exp__price">
              {x.price.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <a className="btn btn--blue" href="#contact" onClick={() => setTopic(x.topic)}>Ask about this</a>
          </div>
        </div>
      </div>
    </section>
  );
}
