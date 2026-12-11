'use client';
import { useEffect, useRef } from 'react';
import Words from '@/components/Words';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { heroSlides } from '@/lib/content';
import { polengReveal, preload, clearLayer } from '@/lib/poleng';

gsap.registerPlugin(useGSAP);

// Each change varies the poleng reveal: origin corner, grid density, which beat leads.
const VARIANTS = [
  { origin: 'bl', cols: 6, lightFirst: false },
  { origin: 'tr', cols: 8, lightFirst: true },
  { origin: 'br', cols: 5, lightFirst: false },
  { origin: 'tl', cols: 7, lightFirst: true },
];
const HOLD = 6.5;

export default function Hero() {
  const root = useRef(null);
  const zoom = useRef(null);
  const base = useRef(null);
  const layer = useRef(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!reduce) {
        gsap.to(zoom.current, { scale: 1.035, duration: 9, ease: 'sine.inOut', yoyo: true, repeat: -1, force3D: true });
      }
    },
    { scope: root }
  );

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = () => window.innerWidth < 900;
    const srcOf = (s) => `${s.src}${isMobile() ? '-m' : ''}.webp`;
    const posOf = (s) => (isMobile() ? s.posM : s.pos);
    let index = 0;
    let busy = false;
    let timer = null;
    let alive = true;
    let visible = true;
    let change = 0;

    base.current.style.objectPosition = posOf(heroSlides[0]);
    // Warm only the upcoming slide, and only once the page has loaded, so the first paint
    // never competes with slides a visitor may not stay long enough to see.
    const warm = (i) => preload(srcOf(heroSlides[i % heroSlides.length]));
    const warmFirst = () => warm(1);
    if (document.readyState === 'complete') warmFirst();
    else window.addEventListener('load', warmFirst, { once: true });

    const schedule = () => {
      clearTimeout(timer);
      timer = setTimeout(next, HOLD * 1000);
    };

    async function next() {
      if (!alive) return;
      if (busy || document.hidden || !visible) return schedule();
      busy = true;
      const nextIndex = (index + 1) % heroSlides.length;
      const slide = heroSlides[nextIndex];
      const src = srcOf(slide);
      await preload(src);
      if (!alive) return;
      const v = VARIANTS[change % VARIANTS.length];
      change += 1;
      await polengReveal(layer.current, { src, pos: posOf(slide), ...v, duration: 1.9, reduced: reduce });
      if (!alive) return;
      const img = base.current;
      img.removeAttribute('srcset');
      img.src = src;
      img.alt = slide.alt;
      img.style.objectPosition = posOf(slide);
      try { await img.decode(); } catch {}
      clearLayer(layer.current);
      index = nextIndex;
      busy = false;
      warm(index + 1);
      schedule();
    }

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.2 });
    io.observe(root.current);
    schedule();
    return () => {
      alive = false;
      window.removeEventListener('load', warmFirst);
      clearTimeout(timer);
      io.disconnect();
      if (layer.current) clearLayer(layer.current);
    };
  }, []);

  const first = heroSlides[0];
  return (
    <section id="home" className="hero" ref={root} aria-label="Pranasanti">
      <div className="hero__frame">
        <div className="hero__zoom" ref={zoom}>
          <img
            ref={base}
            className="hero__img"
            src={`${first.src}.webp`}
            srcSet={`${first.src}-m.webp 1280w, ${first.src}.webp 1920w`}
            sizes="100vw"
            alt={first.alt}
            style={{ objectPosition: first.pos }}
            fetchPriority="high"
          />
          <div className="hero__tiles" ref={layer} aria-hidden="true" />
        </div>
        <div className="hero__shade" aria-hidden="true" />
      </div>
      <div className="hero__content">
        <h1><Words>Yoga & cultural retreats in Bali</Words></h1>
        <p>
          Authentic Balinese experiences by Ni Luh Manis, a Jero priestess. Pranasanti takes you to the heart of
          Bali through spiritual and cultural tours, retreats and yoga classes.
        </p>
        <div className="hero__actions">
          <a className="btn btn--dawn" href="#retreats">Book a day retreat</a>
          <a className="btn btn--ghost-light" href="#about">Meet Luh Manis</a>
        </div>
      </div>
    </section>
  );
}
