import { useEffect, useState } from 'react'
import Shared from './sections/Shared.jsx'
import Axel from './sections/Axel.jsx'
import { me } from './data.js'

const NAV = [
  { id: 'mine', label: 'Projects' },
  { id: 'shared', label: 'Collaborations' },
]

function Nav() {
  const [active, setActive] = useState('')
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)
      let current = ''
      for (const { id } of NAV) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) current = id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <a href="#top" className="logo">
        <span>A</span><span>L</span>
      </a>
      <nav>
        {NAV.map((n) => (
          <a key={n.id} href={`#${n.id}`} className={active === n.id ? 'active' : ''}>
            {n.label}
          </a>
        ))}
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-inner">
        <h1>
          Axel
          <br />
          Langenskiöld
        </h1>
        <p className="hero-sub">{me.tagline}</p>
        <div className="hero-people">
          <a href={me.github} target="_blank" rel="noreferrer">
            <b>A</b> github.com/{me.handle}
          </a>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Axel />
        <Shared />
      </main>
      <footer className="footer">
        <div className="wrap">
          <div className="footer-links">
            <a href={me.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
          <small>© {new Date().getFullYear()} {me.name}</small>
        </div>
      </footer>
    </>
  )
}
