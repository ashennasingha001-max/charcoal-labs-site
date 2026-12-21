import { useState } from 'react'
import Reveal from './Reveal'
import { CONTACT, waLink } from '../data'

const TYPES = ['Business website', 'Mobile app', 'Custom web system', 'E-commerce store', 'Redesign', 'Not sure yet']

export default function Contact() {
  const [form, setForm] = useState({ name: '', business: '', type: TYPES[0], message: '' })
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  // No backend needed: the form opens WhatsApp with the details filled in
  const submit = (e) => {
    e.preventDefault()
    const text =
      `Hi Charcoal Labs!\n\nName: ${form.name}\nBusiness: ${form.business}\nI need: ${form.type}\n\n${form.message}`
    window.open(waLink(text), '_blank', 'noopener')
  }

  return (
    <section className="section" id="contact">
      <div className="container">
        <Reveal className="cta-band">
          <div>
            <h2 className="h2">Let’s build something <span className="dark">great.</span></h2>
            <p>Free consultation. No obligation. Usually a reply within a few hours.</p>
          </div>
          <a className="btn btn--dark" href={waLink()} target="_blank" rel="noreferrer">Chat on WhatsApp →</a>
        </Reveal>

        <div className="contact">
          <Reveal className="contact__info">
            <p className="eyebrow">Contact</p>
            <h2 className="h2">Tell us about your <span className="lime">project.</span></h2>
            <ul className="contact__list">
              <li><span>WhatsApp</span><a href={waLink()} target="_blank" rel="noreferrer">{CONTACT.phoneDisplay}</a></li>
              <li><span>Email</span><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
              <li><span>Based in</span><b>{CONTACT.location}</b></li>
              <li><span>Social</span>
                <b className="contact__social">
                  <a href={CONTACT.facebook} target="_blank" rel="noreferrer">Facebook</a>
                  <a href={CONTACT.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                  <a href={CONTACT.instagram} target="_blank" rel="noreferrer">Instagram</a>
                </b>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={120} as="form" className="form card" onSubmit={submit}>
            <label>Your name<input required value={form.name} onChange={set('name')} placeholder="e.g. Nimal Perera" /></label>
            <label>Business name<input value={form.business} onChange={set('business')} placeholder="e.g. Hill View Guesthouse" /></label>
            <label>What do you need?
              <select value={form.type} onChange={set('type')}>
                {TYPES.map((t) => <option key={t}>{t}</option>)}
              </select>
            </label>
            <label>Message<textarea rows="4" value={form.message} onChange={set('message')} placeholder="A few words about your business and what you want to achieve" /></label>
            <button className="btn btn--lime" type="submit">Send via WhatsApp →</button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
