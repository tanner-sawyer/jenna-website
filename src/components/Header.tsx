import { useState } from 'react'
import './Header.css'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <header className="header">
      <a href="#" onClick={(e) => { e.preventDefault(); scrollTo('hero') }} className="header__logo">
        Jenna Grace Photography
      </a>
      <button
        type="button"
        className="header__menu-btn"
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span className={menuOpen ? 'header__menu-btn--open' : ''} />
        <span className={menuOpen ? 'header__menu-btn--open' : ''} />
        <span className={menuOpen ? 'header__menu-btn--open' : ''} />
      </button>
      <nav className={`header__nav ${menuOpen ? 'header__nav--open' : ''}`}>
        <a href="#about" onClick={(e) => { e.preventDefault(); scrollTo('about') }}>About</a>
        <a href="#gallery" onClick={(e) => { e.preventDefault(); scrollTo('gallery') }}>Gallery</a>
        <a href="#contact" onClick={(e) => { e.preventDefault(); scrollTo('contact') }}>Contact</a>
      </nav>
    </header>
  )
}
