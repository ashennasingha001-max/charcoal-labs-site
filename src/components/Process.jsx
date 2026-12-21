import Reveal from './Reveal'
import { PROCESS } from '../data'

export default function Process() {
  return (
    <section className="section" id="process">
      <div className="container">
        <Reveal className="section__head">
          <p className="eyebrow">How we work</p>
          <h2 className="h2">From idea to launch in <span className="lime">4 steps.</span></h2>
        </Reveal>
        <ol className="steps">
          {PROCESS.map((p, i) => (
            <Reveal as="li" key={p.n} delay={i * 100} className="step">
              <span className="step__n">{p.n}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
