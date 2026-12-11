'use client';
import { useEffect, useState } from 'react';
import Logo from './Logo';
import { nav } from '@/lib/content';

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    // Reload always starts at the top.
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    if (location.hash) history.replaceState(null, '', location.pathname);
    window.scrollTo(0, 0);

    const hero = document.getElementById('home');
    const contact = document.getElementById('contact');
    const headerH = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 84;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const h = headerH();
        setSolid(hero ? hero.getBoundingClientRect().bottom <= h + 1 : true);
        // Hide over the contact section, which shares the last screen with the footer.
        setHidden(contact ? contact.getBoundingClientRect().top <= h + 1 : false);
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    const sections = nav.map((n) => document.getElementById(n.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => io.observe(s));
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const cls = ['header', solid || open ? 'is-solid' : '', hidden && !open ? 'is-hidden' : '', open ? 'is-open' : '']
    .filter(Boolean)
    .join(' ');

  return (
    <header className={cls}>
      <a className="header__brand" href="#home" aria-label="Pranasanti, back to top" onClick={() => setOpen(false)}>
        <Logo />
      </a>
      <nav className="header__nav" aria-label="Main">
        <ul>
          {nav.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} className={active === n.id ? 'is-active' : ''} aria-current={active === n.id ? 'true' : undefined}>
                {n.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <a className="btn btn--dawn header__cta" href="#contact">Book now</a>
      <button
        type="button"
        className="header__toggle"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
      >
        <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        <span className="header__bars" aria-hidden="true" />
      </button>
      <div id="mobile-menu" className="menu" hidden={!open}>
        <ul>
          {nav.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} onClick={() => setOpen(false)}>{n.label}</a>
            </li>
          ))}
        </ul>
        <a className="btn btn--dawn" href="#contact" onClick={() => setOpen(false)}>Book now</a>
      </div>
    </header>
  );
}
