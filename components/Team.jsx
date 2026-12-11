'use client';
import { useEffect, useRef, useState } from 'react';
import Words from '@/components/Words';
import gsap from 'gsap';
import { team } from '@/lib/content';
import { useHoverSelect } from '@/lib/useHoverSelect';

const OPEN = 0.46; // share of the width for the open portrait
const GAP = 10; // px between slices

// Slice boundaries (0..1) for each panel when `open` is the opened one.
function slices(open, n) {
  const closed = (1 - OPEN) / (n - 1);
  const out = [];
  let x = 0;
  for (let i = 0; i < n; i++) {
    const w = i === open ? OPEN : closed;
    out.push([x, x + w]);
    x += w;
  }
  return out;
}

export default function Team() {
  const [open, setOpen] = useState(0);
  const stage = useRef(null);
  const layers = useRef([]);
  const state = useRef(slices(0, team.length).flat());
  const desktop = useRef(false);

  const paint = () => {
    const W = stage.current.clientWidth;
    const s = state.current;
    layers.current.forEach((el, i) => {
      if (!el) return;
      const l = s[i * 2] * W + (i === 0 ? 0 : GAP / 2);
      const r = s[i * 2 + 1] * W - (i === team.length - 1 ? 0 : GAP / 2);
      el.style.clipPath = `inset(0px ${Math.max(0, W - r)}px 0px ${l}px round 8px)`;
      const center = (l + r) / 2;
      const media = el.firstElementChild;
      media.style.transform = `translate3d(${center - (OPEN * W) / 2}px, 0, 0)`;
      const text = el.querySelector('.team__text');
      text.style.transform = `translate3d(${l}px, 0, 0)`;
      const name = el.querySelector('.team__name');
      name.style.transform = `translate3d(${l}px, 0, 0)`;
      name.style.width = `${Math.max(0, r - l)}px`;
    });
  };

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 900px)');
    const apply = () => {
      desktop.current = mq.matches;
      if (mq.matches) paint();
      else layers.current.forEach((el) => {
        if (!el) return;
        el.style.clipPath = '';
        el.firstElementChild.style.transform = '';
        el.querySelector('.team__text').style.transform = '';
        el.querySelector('.team__name').style.transform = '';
        el.querySelector('.team__name').style.width = '';
      });
    };
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(stage.current);
    mq.addEventListener('change', apply);
    return () => { ro.disconnect(); mq.removeEventListener('change', apply); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!desktop.current) return;
    const target = slices(open, team.length).flat();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    gsap.killTweensOf(state.current);
    if (reduce) { state.current.splice(0, target.length, ...target); paint(); return; }
    gsap.to(state.current, { ...Object.fromEntries(target.map((v, i) => [i, v])), duration: 0.65, ease: 'power3.inOut', onUpdate: paint });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const hoverSel = useHoverSelect(setOpen);

  return (
    <section id="team" className="panel panel--mist team" aria-labelledby="team-title">
      <div className="panel__body team__grid">
        <div className="team__side">
          <h2 id="team-title" data-reveal="words"><Words>Your guides</Words></h2>
          <p data-reveal>
            Born and raised in Bali, Luh Manis is a trained Jero, a Balinese priestess who leads ceremonies in her
            community. On becoming a Jero her sensitivity to energy heightened, so she turned to yoga and meditation
            to balance it. She now practices and teaches hatha and prana yoga, and meditation, full-time.
          </p>
          <div className="team__picker" data-reveal="stagger" role="group" aria-label="Choose a guide">
            {team.map((m, i) => (
              <button
                key={m.id}
                type="button"
                className={`team__pick ${open === i ? 'is-on' : ''}`}
                aria-pressed={open === i}
                onClick={() => setOpen(i)}
                onFocus={() => setOpen(i)}
                {...hoverSel(i)}
              >
                <span className="team__pick-thumb" aria-hidden="true"><img src={m.img} alt="" style={{ objectPosition: m.pos }} loading="lazy" /></span>
                <span className="team__pick-name">{m.name}</span>
                <span className="team__pick-role">{m.role}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="team__stage" ref={stage}>
          {team.map((m, i) => (
            <div
              key={m.id}
              className={`team__layer ${open === i ? 'is-open' : ''}`}
              ref={(el) => (layers.current[i] = el)}
              {...hoverSel(i)}
              onClick={() => setOpen(i)}
              data-reveal="image"
              data-dir="up"
            >
              <div className="team__media">
                <img src={m.img} alt={`${m.name}, ${m.role}`} style={{ objectPosition: m.pos }} loading="lazy" />
              </div>
              <div className="team__name" aria-hidden="true">{m.name}</div>
              <div className="team__text">
                <h3>{m.name}</h3>
                <p className="team__role">{m.role}</p>
                <ul>
                  {m.facts.map((f) => <li key={f}>{f}</li>)}
                </ul>
                {m.quote && <p className="team__quote">“{m.quote}”</p>}
              </div>
              <i className="curtain" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
