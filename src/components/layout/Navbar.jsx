import { useEffect, useState } from 'react'
import { Menu, Truck, X } from 'lucide-react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import Button from '../ui/Button.jsx'
import { openQuote } from '../home/quoteNavigation.js'

const links = [
  { label: 'Home', to: '/', end: true },
  { label: 'Performance', to: '/performance' },
  { label: 'Services', to: '/services' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Main navigation">
        <NavLink className="brand" to="/" onClick={closeMenu} aria-label="Ryno home">
          <span className="brand-mark" aria-hidden="true">
            <Truck size={23} strokeWidth={2.2} />
          </span>
          <span>Ryn<span className="brand-accent">o</span></span>
        </NavLink>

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
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) => isActive ? 'is-active' : undefined}
                  onClick={closeMenu}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
            <li>
              <NavLink
                to="/"
                className={({ isActive }) => location.pathname === '/' && location.state?.openTab === 'track' && isActive ? 'is-active' : undefined}
                onClick={(event) => {
                  event.preventDefault()
                  closeMenu()
                  navigate('/', { state: { openTab: 'track' } })
                }}
              >
                Track
              </NavLink>
            </li>
          </ul>
          <Button className="nav-cta" onClick={() => { closeMenu(); openQuote({ navigate }) }}>
            Get a Quote
          </Button>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
