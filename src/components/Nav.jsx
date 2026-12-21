import { useEffect, useState } from 'react'
import Logo from './Logo'
import { waLink } from '../data'

const LINKS = [
  ['Services', '#services'],
  ['Work', '#work'],
  ['Process', '#process'],
  ['About', '#about'],
  ['Contact', '#contact'],
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''} ${open ? 'nav--open' : ''}`}>
      <div className="container nav__inner">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          <Logo size={30} />
          <span>Charcoal <b>Labs</b></span>
        </a>

        <nav className="nav__links">
          {LINKS.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>

        <a className="btn btn--lime btn--sm nav__cta" href={waLink()} target="_blank" rel="noreferrer">
          Free consultation
        </a>

        <button className="nav__burger" aria-label="Menu" onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </div>
    </header>
  )
}
