'use client';
import Logo from './Logo';
import { nav, site } from '@/lib/content';
import { openDialog } from '@/lib/bus';

const ICONS = {
  Instagram: 'M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  Facebook: 'M14 8.5V6.8c0-.8.5-1 .9-1H17V2.1L14 2c-3.3 0-4 2.4-4 4v2.5H8V12h2v10h4V12h2.8l.4-3.5H14z',
  YouTube: 'M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3L10 15z',
};

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer__row">
        <a href="#home" className="footer__brand" aria-label="Pranasanti, back to top"><Logo /></a>
        <nav aria-label="Footer">
          <ul className="footer__links">
            {nav.map((n) => <li key={n.id}><a href={`#${n.id}`}>{n.label}</a></li>)}
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
        <p className="footer__contact">
          {site.address}<br />
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
        <ul className="footer__social">
          {site.socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`Pranasanti on ${s.label}`}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d={ICONS[s.label]} fill="currentColor" /></svg>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="footer__base">
        <span>© Pranasanti | All Rights Reserved</span>
        <span className="footer__legal">
          <button type="button" className="link-btn" onClick={() => openDialog('cancellation')}>Cancellation policy</button>
          <button type="button" className="link-btn" onClick={() => openDialog('privacy')}>Privacy policy</button>
        </span>
      </div>
    </footer>
  );
}
