'use client';
import { useEffect, useRef, useState } from 'react';
import Words from '@/components/Words';
import { site, topics, cancellation } from '@/lib/content';
import { TOPIC, openDialog } from '@/lib/bus';

const EMPTY = { name: '', email: '', topic: '', date: '', people: '', message: '' };

export default function Contact() {
  const [f, setF] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [note, setNote] = useState('');
  const formRef = useRef(null);

  useEffect(() => {
    const on = (e) => {
      setF((v) => ({ ...v, topic: e.detail }));
      setNote(`Experience set to ${e.detail}.`);
    };
    window.addEventListener(TOPIC, on);
    return () => window.removeEventListener(TOPIC, on);
  }, []);

  const set = (k) => (e) => setF((v) => ({ ...v, [k]: e.target.value }));

  const validate = () => {
    const er = {};
    if (!f.name.trim()) er.name = 'Please add your name.';
    if (!/^\S+@\S+\.\S+$/.test(f.email)) er.email = 'Please add a valid email address.';
    if (!f.topic) er.topic = 'Please choose an experience.';
    setErrors(er);
    if (Object.keys(er).length) {
      formRef.current.querySelector(`[name="${Object.keys(er)[0]}"]`)?.focus();
      return false;
    }
    return true;
  };

  const body = () =>
    [
      `Hello Manis, I would like to ask about: ${f.topic}`,
      f.date && `Date: ${f.date}`,
      f.people && `People: ${f.people}`,
      f.message && `\n${f.message}`,
      `\n${f.name} (${f.email})`,
    ]
      .filter(Boolean)
      .join('\n');

  const sendWhatsApp = (e) => {
    e.preventDefault();
    if (!validate()) return;
    window.open(`https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(`Contact from Pranasanti Website: ${body()}`)}`, '_blank', 'noopener');
    setNote('WhatsApp opened with your message. Press send there to reach Manis.');
  };
  const sendEmail = () => {
    if (!validate()) return;
    location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Pranasanti enquiry: ${f.topic}`)}&body=${encodeURIComponent(body())}`;
    setNote('Your email app opened with your message. Press send there to reach Manis.');
  };

  return (
    <section id="contact" className="panel panel--ink contact" aria-labelledby="contact-title">
      <div className="panel__body contact__grid">
        <div className="contact__side">
          <h2 id="contact-title" data-reveal="words"><Words>Plan your day with Manis</Words></h2>
          <ul className="contact__details" data-reveal="stagger">
            <li><span>Studio</span>{site.address}</li>
            <li><span>Email</span><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><span>WhatsApp</span><a href={`https://wa.me/${site.whatsappNumber}`} target="_blank" rel="noopener noreferrer">{site.whatsappDisplay}</a></li>
          </ul>
          <ul className="contact__policy" data-reveal="stagger">
            {cancellation.map((c) => (
              <li key={c.title}><strong>{c.title}</strong> {c.text}</li>
            ))}
          </ul>
          <button type="button" className="link-btn contact__policy-link" onClick={() => openDialog('cancellation')}>
            Read the cancellation policy
          </button>
          <div className="contact__photo frame frame--lobe" data-reveal="image" data-dir="up">
            <img src="/img/contact-luh-batur.webp" alt="Luh Manis seated above Lake Batur, Mount Batur behind her" loading="lazy" />
            <i className="curtain" aria-hidden="true" />
          </div>
        </div>

        <form className="contact__form" data-reveal ref={formRef} onSubmit={sendWhatsApp} noValidate>
          <div className="field">
            <label htmlFor="c-name">Name</label>
            <input id="c-name" name="name" autoComplete="name" value={f.name} onChange={set('name')} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'c-name-err' : undefined} />
            {errors.name && <p className="field__err" id="c-name-err">{errors.name}</p>}
          </div>
          <div className="field">
            <label htmlFor="c-email">Email</label>
            <input id="c-email" name="email" type="email" autoComplete="email" value={f.email} onChange={set('email')} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'c-email-err' : undefined} />
            {errors.email && <p className="field__err" id="c-email-err">{errors.email}</p>}
          </div>
          <div className="field field--wide">
            <label htmlFor="c-topic">Experience</label>
            <select id="c-topic" name="topic" value={f.topic} onChange={set('topic')} aria-invalid={!!errors.topic} aria-describedby={errors.topic ? 'c-topic-err' : undefined}>
              <option value="">Choose a retreat, tour or experience</option>
              {topics.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
            {errors.topic && <p className="field__err" id="c-topic-err">{errors.topic}</p>}
          </div>
          <div className="field">
            <label htmlFor="c-date">Preferred date</label>
            <input id="c-date" name="date" type="date" value={f.date} onChange={set('date')} />
          </div>
          <div className="field">
            <label htmlFor="c-people">People</label>
            <input id="c-people" name="people" type="number" min="1" max="30" inputMode="numeric" value={f.people} onChange={set('people')} />
          </div>
          <div className="field field--wide field--grow">
            <label htmlFor="c-msg">Message</label>
            <textarea id="c-msg" name="message" value={f.message} onChange={set('message')} placeholder="Your hotel area, questions, anything Manis should know" />
          </div>
          <div className="contact__actions field--wide">
            <button type="submit" className="btn btn--dawn">Send on WhatsApp</button>
            <button type="button" className="btn btn--ghost-dark" onClick={sendEmail}>Send by email</button>
          </div>
          <p className="contact__note field--wide" aria-live="polite">{note}</p>
        </form>
      </div>
    </section>
  );
}
