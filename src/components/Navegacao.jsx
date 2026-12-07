import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { brand, navLinks } from '../data/content'
import './Navegacao.css'

export default function Navegacao() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // coloca uma sombra na barra quando a página é rolada
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={scrolled ? 'nav nav--scrolled' : 'nav'}>
      <div className="container nav__inner">
        <a href="#inicio" className="nav__brand">
          {brand.name}
        </a>

        <button
          className="nav__toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={menuOpen ? 'nav__links nav__links--open' : 'nav__links'}>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
