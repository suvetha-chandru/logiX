import { useEffect, useState } from 'react'
import { Menu, Truck, X } from 'lucide-react'
import Button from '../ui/Button.jsx'
import { openQuote } from '../home/quoteNavigation.js'

const links = [
  { label: 'Services', href: '#services' },
  { label: 'Track', href: '#top', action: 'track' },
  { label: 'Fleet', href: '#fleet' },
  { label: 'How it works', href: '#how' },
  { label: 'Performance', href: '#performance' },
  { label: 'Network', href: '#network' },
  { label: 'FAQ', href: '#faq' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Main navigation">
        <a className="brand" href="#top" onClick={closeMenu} aria-label="LogiX home">
          <span className="brand-mark" aria-hidden="true">
            <Truck size={23} strokeWidth={2.2} />
          </span>
          <span>Logi<span className="brand-accent">X</span></span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-menu"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

        <div
          className={`nav-panel${menuOpen ? ' is-open' : ''}`}
          id="primary-menu"
        >
          <ul className="nav-links">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => {
                    closeMenu()
                    if (link.action === 'track') {
                      window.dispatchEvent(new CustomEvent('logix:open-track'))
                    }
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <Button className="nav-cta" onClick={() => { closeMenu(); openQuote() }}>
            Get a Quote
          </Button>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
