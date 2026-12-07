import { useState } from 'react'
import {
  CalendarCheck,
  Check,
  Eye,
  Fuel,
  PlugZap,
  ShieldCheck,
  Smartphone,
  Truck,
} from 'lucide-react'
import cities from '../../data/cities.js'
import fleet from '../../data/fleet.js'
import Button from '../ui/Button.jsx'
import Reveal from '../ui/Reveal.jsx'
import Section from '../ui/Section.jsx'
import { openQuote as navigateToQuote } from './quoteNavigation.js'

const shipBenefits = [
  { icon: Eye, text: 'Real-time shipment visibility' },
  { icon: CalendarCheck, text: 'SLA-backed delivery commitments' },
  { icon: ShieldCheck, text: 'Insured cargo options' },
  { icon: PlugZap, text: 'API and ERP/WMS integration' },
]

const driveBenefits = [
  { icon: Truck, text: 'Steady loads on trunk lanes' },
  { icon: CalendarCheck, text: 'Weekly settlements' },
  { icon: Fuel, text: 'FASTag and fuel support' },
  { icon: Smartphone, text: 'Driver app with load matching' },
]

const initialForm = { name: '', mobile: '', city: '', vehicle: '' }

function Partner() {
  const [showDriverForm, setShowDriverForm] = useState(false)
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [successMessage, setSuccessMessage] = useState('')

  function openQuote() {
    navigateToQuote()
  }

  function updateField(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
    setSuccessMessage('')
  }

  function handleDriverSubmit(event) {
    event.preventDefault()
    const nextErrors = {}
    if (form.name.trim().length < 2) nextErrors.name = 'Enter your full name.'
    if (!/^[6-9]\d{9}$/.test(form.mobile)) {
      nextErrors.mobile = 'Enter a valid 10-digit mobile number starting with 6 to 9.'
    }
    if (!form.city) nextErrors.city = 'Choose your operating city.'
    if (!form.vehicle) nextErrors.vehicle = 'Choose your vehicle type.'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setSuccessMessage('')
      return
    }

    const reference = `LGX-DRV-${Math.floor(1000 + Math.random() * 9000)}`
    setSuccessMessage(`Request ${reference} received. Our fleet team will call you within 24 hours.`)
    setForm(initialForm)
  }

  return (
    <Section
      id="partner"
      tone="dark"
      className="partner-section"
      eyebrow="Partner with LogiX"
      title="Ship with us. Drive with us."
      subtitle="A dependable freight network for businesses that need control and transport partners who want consistent work."
    >
      <div className="partner-cards">
        <Reveal delay={0.05} className="partner-card-reveal">
          <article className="partner-card">
            <div className="partner-card-heading">
              <span className="partner-card-icon" aria-hidden="true"><Truck size={22} /></span>
              <div>
                <p className="partner-card-kicker">For businesses</p>
                <h3>Ship with us</h3>
              </div>
            </div>
            <ul className="partner-benefits">
              {shipBenefits.map(({ icon: Icon, text }) => (
                <li key={text}><Icon size={17} aria-hidden="true" /> <span>{text}</span></li>
              ))}
            </ul>
            <Button onClick={openQuote}>Get a Quote</Button>
          </article>
        </Reveal>

        <Reveal delay={0.12} className="partner-card-reveal">
          <article className="partner-card partner-driver-card">
            <div className="partner-card-heading">
              <span className="partner-card-icon" aria-hidden="true"><Truck size={22} /></span>
              <div>
                <p className="partner-card-kicker">For transporters and drivers</p>
                <h3>Drive with us</h3>
              </div>
            </div>
            <ul className="partner-benefits">
              {driveBenefits.map(({ icon: Icon, text }) => (
                <li key={text}><Icon size={17} aria-hidden="true" /> <span>{text}</span></li>
              ))}
            </ul>
            <Button
              variant="ghost"
              onClick={() => {
                setShowDriverForm((current) => !current)
                setSuccessMessage('')
              }}
              aria-expanded={showDriverForm}
              aria-controls="driver-application-form"
            >
              {showDriverForm ? 'Hide application' : 'Attach your vehicle'}
            </Button>

            {showDriverForm && (
              <form id="driver-application-form" className="driver-form" onSubmit={handleDriverSubmit} noValidate>
                <div className="driver-form-grid">
                  <div className="form-field">
                    <label htmlFor="driver-name">Full name</label>
                    <input id="driver-name" name="name" value={form.name} onChange={updateField} autoComplete="name" aria-invalid={Boolean(errors.name)} />
                    {errors.name && <p className="field-error">{errors.name}</p>}
                  </div>
                  <div className="form-field">
                    <label htmlFor="driver-mobile">Mobile number</label>
                    <input id="driver-mobile" name="mobile" value={form.mobile} onChange={updateField} inputMode="numeric" autoComplete="tel" maxLength="10" placeholder="9876543210" aria-invalid={Boolean(errors.mobile)} />
                    {errors.mobile && <p className="field-error">{errors.mobile}</p>}
                  </div>
                  <div className="form-field">
                    <label htmlFor="driver-city">Operating city</label>
                    <select id="driver-city" name="city" value={form.city} onChange={updateField} aria-invalid={Boolean(errors.city)}>
                      <option value="">Select a city</option>
                      {cities.map((city) => <option key={city.id} value={city.id}>{city.name}</option>)}
                    </select>
                    {errors.city && <p className="field-error">{errors.city}</p>}
                  </div>
                  <div className="form-field">
                    <label htmlFor="driver-vehicle">Vehicle type</label>
                    <select id="driver-vehicle" name="vehicle" value={form.vehicle} onChange={updateField} aria-invalid={Boolean(errors.vehicle)}>
                      <option value="">Select a vehicle</option>
                      {fleet.map((vehicle) => <option key={vehicle.id} value={vehicle.id}>{vehicle.name}</option>)}
                    </select>
                    {errors.vehicle && <p className="field-error">{errors.vehicle}</p>}
                  </div>
                </div>
                <button className="driver-submit" type="submit">Send application <Check size={16} aria-hidden="true" /></button>
                {successMessage && <p className="form-success" role="status"><Check size={17} aria-hidden="true" /> {successMessage}</p>}
              </form>
            )}
          </article>
        </Reveal>
      </div>

      <Reveal delay={0.2} className="case-study-reveal">
        <aside className="case-study-card" aria-label="Illustrative case study">
          <p className="case-study-label">Illustrative case study</p>
          <div className="case-study-copy">
            <h3>How a D2C apparel brand made every dispatch count</h3>
            <blockquote>“LogiX gave our operations team one view from pickup to proof of delivery. We reduced avoidable exceptions without slowing down our next-day promise.”</blockquote>
          </div>
          <div className="case-study-metrics">
            <span><strong>22%</strong> delivery time down</span>
            <span><strong>7.8% → 4.1%</strong> RTO rate</span>
            <span><strong>97.2%</strong> on-time delivery</span>
          </div>
        </aside>
      </Reveal>
    </Section>
  )
}

export default Partner
