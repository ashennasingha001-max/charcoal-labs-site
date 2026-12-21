import { waLink, STACK } from '../data'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__glow" />
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="eyebrow fade-in">Web • Mobile Apps • Custom Systems</p>
          <h1 className="hero__title fade-in d1">
            Digital products that <span className="lime">grow</span> your business.
          </h1>
          <p className="hero__lead fade-in d2">
            Charcoal Labs designs and builds modern websites, mobile apps and custom web systems
            for businesses in Sri Lanka and beyond — fast, mobile-first and made to bring you customers.
          </p>
          <div className="hero__actions fade-in d3">
            <a className="btn btn--lime" href={waLink()} target="_blank" rel="noreferrer">
              Get a free consultation →
            </a>
            <a className="btn btn--ghost" href="#work">See our work</a>
          </div>
          <ul className="hero__stack fade-in d4">
            {STACK.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="device device--a"><img src="/work/site_villa.jpg" alt="" /></div>
          <div className="device device--b"><img src="/work/site_restaurant.jpg" alt="" /></div>
          <div className="device device--phone"><img src="/work/smmobile-mobile.jpg" alt="" /></div>
          <div className="chip chip--1">⚡ Fast & mobile-first</div>
          <div className="chip chip--2">💬 WhatsApp-ready</div>
        </div>
      </div>
    </section>
  )
}
