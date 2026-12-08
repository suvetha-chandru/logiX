import { useEffect, useState } from 'react'
import { ArrowUpRight, Mail, MapPin, Phone, Truck } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import Button from '../ui/Button.jsx'
import { openQuote } from '../home/quoteNavigation.js'

const footerGroups = [
  {
    title: 'Services',
    links: [
      ['Full truckload', '/services#road-freight-ftl'],
      ['Part truckload', '/services#road-freight-ltl'],
      ['Express delivery', '/services#express-parcel'],
      ['Cold chain', '/services#cold-chain'],
    ],
  },
  {
    title: 'Company',
    links: [
      ['Our network', '/performance#network'],
      ['FAQs', '/services#faq'],
    ],
  },
]

function Footer() {
  const navigate = useNavigate()
  const [newsletterState, setNewsletterState] = useState({ error: '', success: '' })
  const [comingSoon, setComingSoon] = useState('')

  function showComingSoon(label) {
    setComingSoon(`${label} coming soon`)
  }

  function handleComingSoonKeyDown(event, label) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      showComingSoon(label)
    }
  }

  useEffect(() => {
    if (!comingSoon) return undefined
    const timeoutId = window.setTimeout(() => setComingSoon(''), 5000)
    return () => window.clearTimeout(timeoutId)
  }, [comingSoon])

  function handleNewsletterSubmit(event) {
    event.preventDefault()
    const email = new FormData(event.currentTarget).get('email')?.toString().trim() || ''
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setNewsletterState({ error: 'Enter a valid email address.', success: '' })
      return
    }
    setNewsletterState({ error: '', success: "You're subscribed. Check your inbox for a confirmation." })
    event.currentTarget.reset()
  }

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link className="brand" to="/" aria-label="Ryno home">
              <span className="brand-mark" aria-hidden="true"><Truck size={23} strokeWidth={2.2} /></span>
              <span>Ryn<span className="brand-accent">o</span></span>
            </Link>
            <p>Moving Indian businesses forward with dependable freight and logistics, mile after mile.</p>
            <Button className="footer-quote-cta" onClick={() => openQuote({ navigate })}>Get a Quote</Button>
            <div className="app-badges" aria-label="App download options">
              {['App Store', 'Google Play'].map((label) => (
                <div className="app-badge" role="button" tabIndex={0} aria-label={`${label}, coming soon`} key={label} onClick={() => showComingSoon(label)} onKeyDown={(event) => handleComingSoonKeyDown(event, label)}>
                  <span>{label === 'App Store' ? 'Download on the' : 'Get it on'}</span>
                  <strong>{label}</strong>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </div>
              ))}
            </div>
            {comingSoon && <p className="newsletter-status is-success" role="status" aria-live="polite">{comingSoon}</p>}
          </div>

          {footerGroups.map((group) => (
            <div className="footer-column" key={group.title}>
              <h2>{group.title}</h2>
              <ul>
                {group.links.map(([label, href]) => (
                  <li key={label}><Link to={href}>{label}</Link></li>
                ))}
              </ul>
            </div>
          ))}

          <div className="footer-column footer-contact">
            <h2>Contact</h2>
            <ul className="contact-list">
              <li>
                <MapPin size={17} aria-hidden="true" />
                <a href="https://www.google.com/maps/search/?api=1&query=Rajajinagar%2C%20Bengaluru" target="_blank" rel="noopener noreferrer" aria-label="Registered office and Bengaluru hub">
                  <span>Registered office and Bengaluru hub</span>
                  <span>Ryno Logistics Pvt. Ltd., 42, Dr. Rajkumar Road, 2nd Block, Rajajinagar, Bengaluru, Karnataka 560010</span>
                </a>
              </li>
              <li><Phone size={17} aria-hidden="true" /><a href="tel:+912261234567">+91 22 6123 4567</a></li>
              <li><Mail size={17} aria-hidden="true" /><a href="mailto:hello@ryno.in">hello@ryno.in</a></li>
            </ul>
            <form className="newsletter-form" onSubmit={handleNewsletterSubmit} noValidate>
              <label htmlFor="newsletter-email">Logistics insights, in your inbox</label>
              <div className="newsletter-field">
                <input id="newsletter-email" name="email" type="email" placeholder="Work email" autoComplete="email" aria-invalid={Boolean(newsletterState.error)} />
                <button type="submit" aria-label="Subscribe to newsletter"><ArrowUpRight size={18} /></button>
              </div>
              {newsletterState.error && <p className="newsletter-status is-error" role="alert">{newsletterState.error}</p>}
              {newsletterState.success && <p className="newsletter-status is-success" role="status">{newsletterState.success}</p>}
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Ryno Logistics. All rights reserved.</p>
          <div className="footer-legal">
            {['Privacy', 'Terms'].map((label) => (
              <a href={`#${label.toLowerCase()}`} aria-disabled="true" key={label} onClick={(event) => { event.preventDefault(); showComingSoon(label) }}>
                {label}
              </a>
            ))}
            <Link className="back-to-top" to="/#top">Back to top</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
