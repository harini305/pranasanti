'use client';
import { useState } from 'react';
import Words from '@/components/Words';
import { dayRetreats } from '@/lib/content';
import { setTopic, openDialog } from '@/lib/bus';

function FlipCard({ r }) {
  const [flipped, setFlipped] = useState(false);
  const onTap = (e) => {
    // Touch: tap turns the card. Fine pointers flip on hover through CSS.
    if (e.target.closest('a,button')) return;
    if (window.matchMedia('(hover: none)').matches) setFlipped((f) => !f);
  };
  return (
    <li className={`flip ${flipped ? 'is-flipped' : ''}`} onClick={onTap}>
      <div className="flip__inner">
        <article className="flip__face flip__front" aria-hidden={flipped}>
          <div className="flip__img frame" data-reveal="image" data-dir="up">
            <img src={r.img} alt={r.alt} style={{ objectPosition: r.pos }} loading="lazy" />
            <i className="curtain" aria-hidden="true" />
          </div>
          <div className="flip__meta">
            <h3>{r.name}</h3>
            <p className="flip__summary">{r.summary}</p>
            <p className="flip__price">
              <span>{r.price}</span>
              <span className="chip">{r.duration}</span>
            </p>
          </div>
          <button type="button" className="flip__turn" onClick={() => setFlipped(true)} aria-label={`Show details of ${r.name}`}>
            <span aria-hidden="true">Details</span>
          </button>
        </article>
        <article className="flip__face flip__back">
          <h3>{r.name}</h3>
          <p className="flip__time">{r.time}, {r.duration}</p>
          <p className="flip__label">Included</p>
          <ul className="flip__list">
            {r.included.map((i) => <li key={i}>{i}</li>)}
          </ul>
          {r.note && <p className="flip__note">{r.note}</p>}
          <div className="flip__actions">
            <a className="btn btn--dawn" href="#contact" onClick={() => setTopic(r.name)}>Book this day</a>
            <button type="button" className="flip__back-btn" onClick={() => setFlipped(false)} aria-label={`Back to the ${r.name} photo`}>
              Photo
            </button>
          </div>
        </article>
      </div>
    </li>
  );
}

export default function Retreats() {
  return (
    <section id="retreats" className="panel panel--mist retreats" aria-labelledby="retreats-title">
      <div className="split-head">
        <h2 id="retreats-title" data-reveal="words"><Words>Day retreats</Words></h2>
        <p data-reveal>
          Based in Ubud, the cultural and spiritual centre of Bali, our days take you to the Kintamani region around
          Mount Batur, where all five elements (air, water, earth, fire and spirit) come together.
        </p>
      </div>
      <ul className="panel__body flips" data-reveal="stagger">
        {dayRetreats.map((r) => <FlipCard key={r.name} r={r} />)}
      </ul>
      <p className="retreats__foot" data-reveal>
        Full refund when you cancel more than 48 hours before your booking.{' '}
        <button type="button" className="link-btn" onClick={() => openDialog('cancellation')}>Cancellation policy</button>
      </p>
    </section>
  );
}
