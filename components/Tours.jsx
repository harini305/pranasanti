'use client';
import { useEffect, useRef, useState } from 'react';
import Words from '@/components/Words';
import gsap from 'gsap';
import { tours } from '@/lib/content';
import { setTopic } from '@/lib/bus';
import { useHoverSelect } from '@/lib/useHoverSelect';
import { polengReveal, preload, clearLayer } from '@/lib/poleng';

const ORIGINS = ['bl', 'tr', 'br', 'tl'];

function DawnClock({ tour, reduce }) {
  const track = useRef(null);
  const progress = useRef(null);
  const sun = useRef(null);
  const [stop, setStop] = useState(0);
  const pct = (t) => ((t - tour.start) / (tour.end - tour.start)) * 100;

  useEffect(() => {
    setStop(0);
    const w = track.current.clientWidth;
    const stops = tour.stops.map((s) => pct(s.t) / 100);
    gsap.killTweensOf([progress.current, sun.current]);
    if (reduce) {
      gsap.set(progress.current, { scaleX: 1 });
      gsap.set(sun.current, { x: w });
      setStop(tour.stops.length - 1);
      return;
    }
    const state = { p: 0 };
    gsap.set(progress.current, { scaleX: 0 });
    gsap.set(sun.current, { x: 0 });
    const tw = gsap.to(state, {
      p: 1,
      duration: 2.6,
      ease: 'power1.inOut',
      onUpdate: () => {
        gsap.set(progress.current, { scaleX: state.p });
        gsap.set(sun.current, { x: state.p * w });
        let i = 0;
        stops.forEach((s, k) => { if (state.p >= s - 0.001) i = k; });
        setStop((prev) => (prev === i ? prev : i));
      },
    });
    return () => tw.kill();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tour.id, reduce]);

  // The tour can change before the effect resets the stop, so clamp to this tour's stops.
  const at = Math.min(stop, tour.stops.length - 1);
  const current = tour.stops[at];
  return (
    <div className="clock">
      <div className="clock__track" ref={track}>
        <span className="clock__base" />
        <span className="clock__progress" ref={progress} />
        <span className="clock__sun" ref={sun} aria-hidden="true"><i /></span>
        {tour.stops.map((s, i) => (
          <button
            key={s.time + i}
            type="button"
            className={`clock__stop ${i <= at ? 'is-lit' : ''} ${i === at ? 'is-current' : ''}`}
            style={{ left: `${pct(s.t)}%` }}
            onMouseEnter={() => setStop(i)}
            onFocus={() => setStop(i)}
            onClick={() => setStop(i)}
            aria-label={`${s.time}: ${s.text}`}
          >
            <span className="clock__time">{s.time}</span>
          </button>
        ))}
      </div>
      <p className="clock__caption" aria-live="polite">
        <strong>{current.time}</strong> {current.text}
      </p>
    </div>
  );
}

export default function Tours() {
  const [active, setActive] = useState(0);
  const [reduce, setReduce] = useState(false);
  const frame = useRef(null);
  const layer = useRef(null);
  const base = useRef(null);
  const busy = useRef(false);
  const queued = useRef(null);
  const shownIdx = useRef(0);
  const changes = useRef(0);
  const tabs = useRef([]);

  useEffect(() => {
    setReduce(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  // Swap the photo with a short poleng echo of the hero transition.
  useEffect(() => {
    const run = async (idx) => {
      if (idx === shownIdx.current) return;
      if (busy.current) { queued.current = idx; return; }
      busy.current = true;
      const t = tours[idx];
      await preload(t.img);
      await polengReveal(layer.current, {
        src: t.img, pos: '50% 50%', cols: 4, origin: ORIGINS[changes.current++ % 4],
        lightFirst: changes.current % 2 === 0, duration: 1.0, reduced: reduce,
      });
      base.current.src = t.img;
      base.current.alt = t.alt;
      try { await base.current.decode(); } catch {}
      clearLayer(layer.current);
      shownIdx.current = idx;
      busy.current = false;
      if (queued.current !== null) { const q = queued.current; queued.current = null; run(q); }
    };
    run(active);
  }, [active, reduce]);

  const hoverSel = useHoverSelect(setActive);
  const onKey = (e, i) => {
    const n = tours.length;
    let j = null;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') j = (i + 1) % n;
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') j = (i - 1 + n) % n;
    if (e.key === 'Home') j = 0;
    if (e.key === 'End') j = n - 1;
    if (j !== null) { e.preventDefault(); setActive(j); tabs.current[j]?.focus(); }
  };

  const t = tours[active];
  return (
    <section id="tours" className="panel panel--ink tours" aria-labelledby="tours-title">
      <div className="panel__body tours__grid">
        <div className="tours__side">
          <h2 id="tours-title" data-reveal="words"><Words>Day tours in Kintamani</Words></h2>
          <p className="tours__intro" data-reveal>
            Discover authentic Bali, away from the crowds. Our tours start before dawn in the Kintamani region,
            where Luh Manis is from, an area known for its deep spiritual and healing power.
          </p>
          <div className="tours__list" data-reveal="stagger" role="tablist" aria-label="Day tours" aria-orientation="vertical">
            {tours.map((x, i) => (
              <button
                key={x.id}
                ref={(el) => (tabs.current[i] = el)}
                type="button"
                role="tab"
                id={`tour-tab-${x.id}`}
                aria-selected={active === i}
                aria-controls="tour-panel"
                tabIndex={active === i ? 0 : -1}
                className={`tour-row ${active === i ? 'is-active' : ''}`}
                onClick={() => setActive(i)}
                {...hoverSel(i)}
                onPointerEnter={() => preload(x.img)}
                onKeyDown={(e) => onKey(e, i)}
              >
                <span className="tour-row__name">{x.name}</span>
                <span className="tour-row__meta">Departs {x.depart}, {x.duration}</span>
                <span className="tour-row__price">{x.price}</span>
              </button>
            ))}
          </div>
          <p className="tours__giving" data-reveal>
            A percentage of all proceeds from our tours go to the elders of the Bali Mula tribe and the oldest
            villages, to preserve their culture and support local organic farming.
          </p>
        </div>

        <div className="tours__stage" id="tour-panel" role="tabpanel" aria-labelledby={`tour-tab-${t.id}`}>
          <div className="tours__photo frame" ref={frame} data-reveal="image" data-dir="left">
            <img ref={base} src={tours[0].img} alt={tours[0].alt} loading="lazy" />
            <div className="tours__tiles" ref={layer} aria-hidden="true" />
            <p className="tours__summary">{t.summary}</p>
            <i className="curtain" aria-hidden="true" />
          </div>
          <div data-reveal><DawnClock tour={t} reduce={reduce} /></div>
          <div className="tours__facts" data-reveal>
            <dl>
              <div><dt>Includes</dt><dd>{t.includes}</dd></div>
              <div><dt>Bring</dt><dd>{t.bring}</dd></div>
              <div><dt>Available</dt><dd>{t.available}</dd></div>
            </dl>
            <a className="btn btn--dawn" href="#contact" onClick={() => setTopic(t.name)}>Book this tour</a>
          </div>
        </div>
      </div>
    </section>
  );
}
