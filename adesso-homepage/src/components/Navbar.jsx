import { useState, useEffect } from 'react'
import './Navbar.css'

const navItems = [
  {
    label: 'Services',
    submenu: [
      { label: 'Custom Application Development', href: '#services' },
      { label: 'Cloud Native & Application Modernization', href: '#services' },
      { label: 'Enterprise Agentic Applications', href: '#services' },
      { label: 'Digital Consulting', href: '#services' },
    ],
  },
  {
    label: 'Industries',
    submenu: [
      { label: 'Banking & Financial Services', href: '#industries' },
      { label: 'Insurance', href: '#industries' },
      { label: 'Retail & Consumer Goods', href: '#industries' },
      { label: 'Public Administration', href: '#industries' },
      { label: 'Manufacturing', href: '#industries' },
      { label: 'Utilities & Energy', href: '#industries' },
    ],
  },
  { label: 'Case Studies', href: '#casestudies' },
  { label: 'Company', href: '#company' },
  { label: 'Work with us', href: '#careers' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner container">
        {/* Logo */}
        <a href="#" className="navbar__logo">
          <svg width="120" height="32" viewBox="0 0 120 32" fill="none">
            <text x="0" y="24" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="26" fill="#e2001a">adesso</text>
            <text x="82" y="24" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="14" fill="#1a1a2e">.it</text>
          </svg>
        </a>

        {/* Desktop Nav */}
        <nav className="navbar__nav">
          {navItems.map((item) =>
            item.submenu ? (
              <div
                key={item.label}
                className="navbar__item navbar__item--dropdown"
                onMouseEnter={() => setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <span className="navbar__link">
                  {item.label}
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                    <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                  </svg>
                </span>
                {activeDropdown === item.label && (
                  <div className="navbar__dropdown">
                    {item.submenu.map((sub) => (
                      <a key={sub.label} href={sub.href} className="navbar__dropdown-item">
                        {sub.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <a key={item.label} href={item.href} className="navbar__link navbar__item">
                {item.label}
              </a>
            )
          )}
        </nav>

        {/* Actions */}
        <div className="navbar__actions">
          <a href="#contact" className="btn btn--primary navbar__cta">
            Contact us
          </a>
          <button
            className="navbar__burger"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="navbar__mobile">
          <div className="container">
            {navItems.map((item) => (
              <div key={item.label}>
                <a
                  href={item.href || '#'}
                  className="navbar__mobile-link"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </a>
                {item.submenu && (
                  <div className="navbar__mobile-sub">
                    {item.submenu.map((sub) => (
                      <a
                        key={sub.label}
                        href={sub.href}
                        className="navbar__mobile-sublink"
                        onClick={() => setMobileOpen(false)}
                      >
                        {sub.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <a href="#contact" className="btn btn--primary" style={{ marginTop: 16 }}>
              Contact us
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
