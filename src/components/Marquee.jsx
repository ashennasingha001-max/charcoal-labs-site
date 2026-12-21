import { INDUSTRIES } from '../data'

export default function Marquee() {
  const row = [...INDUSTRIES, ...INDUSTRIES]
  return (
    <div className="marquee" aria-label="Businesses we build for">
      <div className="marquee__track">
        {row.map((item, i) => (
          <span key={i} className="marquee__item">{item}<i>✦</i></span>
        ))}
      </div>
    </div>
  )
}
