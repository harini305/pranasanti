import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Scroll reveals for every section. Runs once per element, animates only transform/opacity,
// and has a failsafe so nothing can stay hidden.
//   data-reveal="true"    block fades up
//   data-reveal="words"   heading: each word rises out of its mask (uses <Words>)
//   data-reveal="stagger" the block's children fade up one after another
//   data-reveal="image"   frame: its .curtain slides away while the photo settles from a slight zoom
//                         data-dir = up | down | left | right (the way the curtain leaves)
const AXIS = { up: ['scaleY', '50% 0%'], down: ['scaleY', '50% 100%'], left: ['scaleX', '0% 50%'], right: ['scaleX', '100% 50%'] };

function hide(el) {
  const kind = el.dataset.reveal;
  if (kind === 'words') gsap.set(el.querySelectorAll('.rw__in'), { yPercent: 130 });
  else if (kind === 'stagger') gsap.set(el.children, { opacity: 0, y: 16 });
  else if (kind === 'image') {
    const [prop, origin] = AXIS[el.dataset.dir] || AXIS.up;
    // Raise both axes (CSS rests the curtain at scaleY(0)); only `prop` animates away on reveal.
    gsap.set(el.querySelector(':scope > .curtain'), { scaleX: 1, scaleY: 1, transformOrigin: origin });
    gsap.set(el.querySelectorAll(':scope img'), { scale: 1.12 });
  } else gsap.set(el, { opacity: 0, y: 18 });
}

function show(el, delay = 0, quick = false) {
  if (el.dataset.revealed) return;
  el.dataset.revealed = '1';
  const kind = el.dataset.reveal;
  const d = quick ? 0.35 : 1;
  if (kind === 'words') {
    gsap.to(el.querySelectorAll('.rw__in'), { yPercent: 0, duration: 0.95 * d, ease: 'power3.out', stagger: 0.06 * d, delay, clearProps: 'transform' });
  } else if (kind === 'stagger') {
    gsap.to(el.children, { opacity: 1, y: 0, duration: 0.7 * d, ease: 'power2.out', stagger: 0.07 * d, delay, clearProps: 'opacity,transform' });
  } else if (kind === 'image') {
    const [prop] = AXIS[el.dataset.dir] || AXIS.up;
    gsap.to(el.querySelector(':scope > .curtain'), { [prop]: 0, duration: 1.1 * d, ease: 'power4.inOut', delay });
    gsap.to(el.querySelectorAll(':scope img'), { scale: 1, duration: 1.6 * d, ease: 'power3.out', delay, clearProps: 'transform' });
  } else {
    gsap.to(el, { opacity: 1, y: 0, duration: 0.8 * d, ease: 'power2.out', delay, clearProps: 'opacity,transform' });
  }
}

export function initReveals() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  // Skip anything already shown, so a re-run (hot reload, remount) can never hide it for good.
  const items = gsap.utils.toArray('[data-reveal]').filter((el) => !el.dataset.revealed);
  items.forEach(hide);

  const triggers = ScrollTrigger.batch(items, {
    start: 'top 90%',
    once: true,
    onEnter: (els) => els.forEach((el, i) => show(el, i * 0.09)),
  });

  // Failsafe: whatever is on screen and still hidden is shown quickly.
  const sweep = () => items.forEach((el) => {
    if (el.dataset.revealed) return;
    const r = el.getBoundingClientRect();
    if (r.top < innerHeight && r.bottom > 0) show(el, 0, true);
  });
  const t = setTimeout(sweep, 2000);
  ScrollTrigger.addEventListener('scrollEnd', sweep);
  const onLoad = () => ScrollTrigger.refresh();
  window.addEventListener('load', onLoad);

  return () => {
    clearTimeout(t);
    ScrollTrigger.removeEventListener('scrollEnd', sweep);
    window.removeEventListener('load', onLoad);
    triggers.forEach((tr) => tr.kill());
  };
}
