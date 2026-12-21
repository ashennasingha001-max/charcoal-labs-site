import Reveal from './Reveal'
import { WORK } from '../data'

export default function Work() {
  const [featured, ...rest] = WORK
  return (
    <section className="section section--alt" id="work">
      <div className="container">
        <Reveal className="section__head">
          <p className="eyebrow">Our work</p>
          <h2 className="h2">Built to look good. <span className="lime">Built to work.</span></h2>
          <p className="section__sub">A live client project and concept designs that show what we can build for your industry.</p>
        </Reveal>

        <Reveal className="work-feature card">
          <div className="work-feature__img">
            <img src={featured.img} alt={`${featured.title} website`} loading="lazy" />
          </div>
          <div className="work-feature__body">
            <span className="badge badge--live">● {featured.type}</span>
            <h3>{featured.title}</h3>
            <p>{featured.desc}</p>
            <a className="btn btn--lime btn--sm" href={featured.link} target="_blank" rel="noreferrer">View live site ↗</a>
          </div>
        </Reveal>

        <div className="work-grid">
          {rest.map((w, i) => (
            <Reveal key={w.title} delay={i * 80} className="work-card card">
              <div className="work-card__img"><img src={w.img} alt={`${w.title} concept`} loading="lazy" /></div>
              <div className="work-card__body">
                <span className="badge">{w.type}</span>
                <h3>{w.title}</h3>
                <p>{w.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
