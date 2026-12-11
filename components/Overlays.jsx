'use client';
import { useEffect, useRef, useState } from 'react';
import { initReveals } from '@/lib/reveal';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DIALOG } from '@/lib/bus';
import { site } from '@/lib/content';

gsap.registerPlugin(ScrollTrigger);

function Dialog({ id, label, current, onClose, className = '', children }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (current === id && !d.open) d.showModal();
    if (current !== id && d.open) d.close();
  }, [current, id]);
  return (
    <dialog
      ref={ref}
      className={`dialog ${className}`}
      aria-label={label}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      {children}
    </dialog>
  );
}

export default function Overlays() {
  const [current, setCurrent] = useState(null);
  const [waHidden, setWaHidden] = useState(false);
  const video = useRef(null);
  const close = () => setCurrent(null);

  useEffect(() => {
    const on = (e) => setCurrent(e.detail);
    window.addEventListener(DIALOG, on);
    return () => window.removeEventListener(DIALOG, on);
  }, []);

  useEffect(() => {
    if (current !== 'film' && video.current) video.current.pause();
    if (current === 'film' && video.current) video.current.play().catch(() => {});
  }, [current]);

  // WhatsApp hides over the contact section and footer.
  useEffect(() => {
    const contact = document.getElementById('contact');
    const io = new IntersectionObserver(([e]) => setWaHidden(e.isIntersecting), { rootMargin: '0px 0px -35% 0px' });
    if (contact) io.observe(contact);
    return () => io.disconnect();
  }, []);

  // Reveal system (lib/reveal.js): words, blocks, staggered lists and image curtains, once, with a failsafe.
  useEffect(() => initReveals(), []);

  return (
    <>
      <a
        className={`wa-float ${waHidden ? 'is-hidden' : ''}`}
        href={`https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent('Contact from Pranasanti Website: ')}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Pranasanti on WhatsApp"
        tabIndex={waHidden ? -1 : 0}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6a2.5 2.5 0 0 0 1.7-1.2 2 2 0 0 0 .1-1.2c0-.1-.2-.2-.4-.3z" />
        </svg>
      </a>

      <Dialog id="film" label="Pranasanti film" current={current} onClose={close} className="dialog--video">
        <button type="button" className="dialog__close" onClick={close} aria-label="Close film">×</button>
        {current === 'film' && (
          <video ref={video} src="/video/pranasanti-film.mp4" poster="/img/film-poster.webp" controls playsInline preload="none" />
        )}
      </Dialog>

      <Dialog id="cancellation" label="Cancellation policy" current={current} onClose={close}>
        <div className="dialog__inner">
          <div className="dialog__head">
            <h2>Booking cancellation &amp; refund policy</h2>
            <button type="button" className="dialog__close" onClick={close} aria-label="Close">×</button>
          </div>
          <p>We understand that plans can change. Below is our policy for cancellations and refunds:</p>
          <h3>Cancellation deadlines</h3>
          <p>Full Refund: Cancel more than 48 hours before your booking to receive a 100% refund.</p>
          <p>Partial Refund: Cancel more than 24 hours before your booking to receive a 50% refund.</p>
          <p>No Refund: Cancellations made less than 24 hours before the booking are non-refundable.</p>
          <h3>How to cancel</h3>
          <p>To cancel your booking, please contact us at {site.email} or through our booking platform. Refunds will be processed to the original payment method within 14 business days.</p>
          <h3>Late or missing refunds</h3>
          <p>If you haven’t received your refund within the expected time: check your bank or payment account, then contact your payment provider (processing times may vary). If the issue persists, reach out to us at {site.email}.</p>
          <h3>Exceptions</h3>
          <p>Special promotions or discounted bookings may have different cancellation terms. No refunds will be issued for no-shows or late cancellations (within 24 hours).</p>
          <h3>Need help?</h3>
          <p>For questions about cancellations or refunds, contact us at {site.email}</p>
        </div>
      </Dialog>

      <Dialog id="privacy" label="Privacy policy" current={current} onClose={close}>
        <div className="dialog__inner">
          <div className="dialog__head">
            <h2>Privacy policy</h2>
            <button type="button" className="dialog__close" onClick={close} aria-label="Close">×</button>
          </div>
          <p>Last Updated: 30 May 2025</p>
          <p>This Privacy Policy explains how Pranasanti Yoga (“we,” “us,” or “our”) collects, uses, and protects your personal information when you visit or make a purchase from our website.</p>
          <h3>1. Information we collect</h3>
          <p>Personal Information: Name, email address, phone number, shipping/billing address, payment details (processed securely via our payment gateway).</p>
          <p>Automated Data: IP address, browser type, device information, and browsing behavior (via cookies and similar technologies).</p>
          <h3>2. How we use your information</h3>
          <p>Your data is used solely to: process and fulfill your orders; communicate with you about your purchase (order confirmations, pickup information, updates, etc.); improve our website and services; comply with legal obligations. We do not sell, rent, or share your personal information with third parties for marketing purposes.</p>
          <h3>3. Third-party services</h3>
          <p>Certain third-party services may collect data for operational purposes: Google Analytics helps us analyze website traffic and user behavior; reCAPTCHA protects our site from spam and abuse; payment processors (e.g., Stripe, PayPal) securely handle transactions. These services may use cookies or tracking technologies. You can manage cookie preferences in your browser settings.</p>
          <h3>4. Data security</h3>
          <p>We implement industry-standard security measures to protect your information. However, no online transmission is 100% secure—you provide data at your own risk.</p>
          <h3>5. Your rights</h3>
          <p>Depending on your location, you may have the right to access, correct, or delete your personal data; opt out of marketing communications; restrict or object to data processing. To exercise these rights, contact us at {site.email}.</p>
          <h3>6. Changes to this policy</h3>
          <p>We may update this policy periodically. The latest version will always be posted here with the effective date.</p>
          <h3>7. Contact us</h3>
          <p>For privacy-related questions, email us at: {site.email}</p>
        </div>
      </Dialog>
    </>
  );
}
