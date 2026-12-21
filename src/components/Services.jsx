import Reveal from './Reveal'
import { SERVICES } from '../data'

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <Reveal className="section__head">
          <p className="eyebrow">What we do</p>
          <h2 className="h2">Everything your business needs <span className="lime">online.</span></h2>
        </Reveal>

        <div className="bento">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 80} className={`card service ${s.wide ? 'service--wide' : ''}`}>
              <div className="service__icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <ul className="tags">{s.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
