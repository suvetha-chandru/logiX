import { useState } from 'react'
import { ArrowUpRight, Mail, MapPin, Phone, Truck } from 'lucide-react'
import Button from '../ui/Button.jsx'
import { openQuote } from '../home/quoteNavigation.js'

const footerGroups = [
  {
    title: 'Services',
    links: [
      ['Full truckload', '#services'],
      ['Part truckload', '#services'],
      ['Express delivery', '#services'],
      ['Cold chain', '#services'],
    ],
  },
  {
    title: 'Company',
    links: [
      ['About LogiX', '#partner'],
      ['Our network', '#network'],
      ['Careers', '#partner'],
      ['FAQs', '#faq'],
    ],
  },
]

function Footer() {
  const [newsletterState, setNewsletterState] = useState({ error: '', success: '' })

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
            <a className="brand" href="#top" aria-label="LogiX home">
              <span className="brand-mark" aria-hidden="true">
                <Truck size={23} strokeWidth={2.2} />
              </span>
              <span>Logi<span className="brand-accent">X</span></span>
            </a>
            <p>
              Moving Indian businesses forward with dependable freight and
              logistics, mile after mile.
            </p>
            <Button className="footer-quote-cta" onClick={openQuote}>Get a Quote</Button>
            <div className="app-badges" aria-label="App download options">
              <div className="app-badge" role="img" aria-label="Download on the App Store">
                <span>Download on the</span>
                <strong>App Store</strong>
                <ArrowUpRight size={15} aria-hidden="true" />
              </div>
              <div className="app-badge" role="img" aria-label="Get it on Google Play">
                <span>Get it on</span>
                <strong>Google Play</strong>
                <ArrowUpRight size={15} aria-hidden="true" />
              </div>
            </div>
          </div>

          {footerGroups.map((group) => (
            <div className="footer-column" key={group.title}>
              <h2>{group.title}</h2>
              <ul>
                {group.links.map(([label, href]) => (
                  <li key={label}>
                    <a href={href}>{label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="footer-column footer-contact">
            <h2>Contact</h2>
            <ul className="contact-list">
              <li>
                <MapPin size={17} aria-hidden="true" />
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Rajajinagar%2C%20Bengaluru"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Registered office and Bengaluru hub: LogiX Logistics Pvt. Ltd., 42, Dr. Rajkumar Road, 2nd Block, Rajajinagar, Bengaluru, Karnataka 560010"
                >
                  <span>Registered office and Bengaluru hub</span>
                  <span>LogiX Logistics Pvt. Ltd., 42, Dr. Rajkumar Road, 2nd Block, Rajajinagar, Bengaluru, Karnataka 560010</span>
                </a>
              </li>
              <li>
                <Phone size={17} aria-hidden="true" />
                <a href="tel:+912261234567">+91 22 6123 4567</a>
              </li>
              <li>
                <Mail size={17} aria-hidden="true" />
                <a href="mailto:hello@logix.in">hello@logix.in</a>
              </li>
            </ul>
            <form className="newsletter-form" onSubmit={handleNewsletterSubmit} noValidate>
              <label htmlFor="newsletter-email">Logistics insights, in your inbox</label>
              <div className="newsletter-field">
                <input
                  id="newsletter-email"
                  name="email"
                  type="email"
                  placeholder="Work email"
                  autoComplete="email"
                  aria-invalid={Boolean(newsletterState.error)}
                />
                <button type="submit" aria-label="Subscribe to newsletter">
                  <ArrowUpRight size={18} />
                </button>
              </div>
              {newsletterState.error && <p className="newsletter-status is-error" role="alert">{newsletterState.error}</p>}
              {newsletterState.success && <p className="newsletter-status is-success" role="status">{newsletterState.success}</p>}
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} LogiX Logistics. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#faq">Privacy</a>
            <a href="#faq">Terms</a>
            <a className="back-to-top" href="#top">Back to top</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
