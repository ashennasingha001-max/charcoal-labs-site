import Reveal from './Reveal'
import Logo from './Logo'
import { STACK } from '../data'

export default function About() {
  return (
    <section className="section section--alt" id="about">
      <div className="container about">
        <Reveal className="about__copy">
          <p className="eyebrow">About Charcoal Labs</p>
          <h2 className="h2">A small studio with <span className="lime">big attention</span> to detail.</h2>
          <p>
            Charcoal Labs is a Sri Lankan web and mobile development studio. We work directly with
            business owners — no middlemen — so you always know who is building your product and
            what is happening next.
          </p>
          <p>
            Every project starts with understanding your goals, your customers and your budget, then
            turning that into something fast, clear and easy for your customers to use.
          </p>
        </Reveal>

        <Reveal delay={120} className="founder card">
          <div className="founder__top">
            <div className="founder__avatar"><Logo size={42} /></div>
            <div>
              <h3>Ashen Ranasingha</h3>
              <p className="founder__role">Founder · Mobile & Web Application Developer</p>
            </div>
          </div>
          <p className="founder__text">
            Builds web and mobile applications with React, React Native and Node.js, and handles every
            Charcoal Labs project from first call to launch.
          </p>
          <ul className="tags">{STACK.map((s) => <li key={s}>{s}</li>)}</ul>
        </Reveal>
      </div>
    </section>
  )
}
