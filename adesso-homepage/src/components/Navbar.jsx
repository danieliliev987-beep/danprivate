import { useState } from 'react'
import './Navbar.css'

export default function Navbar() {
  const [lang, setLang] = useState('it')
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="navbar">
      <div className="navbar__inner">
        {/* Logo */}
        <a href="#" className="navbar__logo" aria-label="adesso.it home">
          <svg width="110" height="30" viewBox="0 0 110 30" fill="none">
            <text x="0" y="24" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="26" fill="#e2001a">adesso</text>
            <text x="82" y="24" fontFamily="Inter, sans-serif" fontWeight="600" fontSize="14" fill="#1a1a2e">.it</text>
          </svg>
        </a>

        {/* Search */}
        <div className="navbar__search">
          <input type="text" placeholder="Cerca" aria-label="Cerca" />
          <button className="navbar__search-btn" aria-label="Cerca">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M10.5 10.5L14 14" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
              <circle cx="6.5" cy="6.5" r="4.5" stroke="white" strokeWidth="1.8"/>
            </svg>
          </button>
        </div>

        {/* Desktop nav */}
        <nav className="navbar__nav" aria-label="Navigazione principale">
          <a href="#chi-siamo" className="navbar__nav-item">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <circle cx="10" cy="7" r="3.5" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M3 17c0-3.866 3.134-7 7-7s7 3.134 7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <span>Chi siamo</span>
          </a>
          <a href="#careers" className="navbar__nav-item">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <rect x="3" y="7" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M7 7V5a3 3 0 016 0v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <span>Lavora con noi</span>
          </a>
          <a href="#su-cosa-lavoriamo" className="navbar__nav-item">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M10 2a5 5 0 015 5c0 2.5-1.5 4.5-3.5 5.3V14h-3v-1.7C6.5 11.5 5 9.5 5 7a5 5 0 015-5z" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M8 16h4M9 18h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <span>Su cosa lavoriamo</span>
          </a>
        </nav>

        {/* Language + mobile burger */}
        <div className="navbar__right">
          <div className="navbar__lang">
            <button
              className={`navbar__lang-btn${lang === 'it' ? ' active' : ''}`}
              onClick={() => setLang('it')}
            >it</button>
            <span className="navbar__lang-sep">|</span>
            <button
              className={`navbar__lang-btn${lang === 'en' ? ' active' : ''}`}
              onClick={() => setLang('en')}
            >en</button>
          </div>
          <button
            className="navbar__burger"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <nav className="navbar__mobile" aria-label="Menu mobile">
          <a href="#chi-siamo" onClick={() => setMobileOpen(false)}>Chi siamo</a>
          <a href="#careers" onClick={() => setMobileOpen(false)}>Lavora con noi</a>
          <a href="#su-cosa-lavoriamo" onClick={() => setMobileOpen(false)}>Su cosa lavoriamo</a>
        </nav>
      )}
    </header>
  )
}
