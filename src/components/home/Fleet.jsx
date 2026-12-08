import { ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import fleet from '../../data/fleet.js'
import Button from '../ui/Button.jsx'
import Reveal from '../ui/Reveal.jsx'
import Section from '../ui/Section.jsx'
import { openQuote } from './quoteNavigation.js'

const vehicleShapes = {
  'tata-ace': {
    cargo: { x: 48, y: 58, width: 96, height: 17 },
    wheels: [86, 178],
  },
  'bolero-pickup': {
    cargo: { x: 28, y: 58, width: 116, height: 17 },
    wheels: [63, 178],
  },
  '14ft-eicher': {
    cargo: { x: 15, y: 39, width: 129, height: 36 },
    wheels: [43, 99, 178],
  },
  '32ft-mxl': {
    cargo: { x: 4, y: 27, width: 140, height: 48 },
    wheels: [31, 68, 107, 178],
  },
  'reefer-truck': {
    cargo: { x: 15, y: 36, width: 129, height: 39 },
    wheels: [43, 99, 178],
  },
}

function VehicleGraphic({ vehicle }) {
  const shape = vehicleShapes[vehicle.id]
  const { x, y, width, height } = shape.cargo

  return (
    <svg
      className="fleet-vehicle-graphic"
      viewBox="0 0 220 100"
      role="img"
      aria-label={`${vehicle.name} vehicle illustration`}
    >
      <path className="vehicle-ground-line" d="M12 88h196" />
      <rect
        className="vehicle-cargo"
        x={x}
        y={y}
        width={width}
        height={height}
        rx="4"
      />
      {vehicle.id === 'bolero-pickup' && (
        <path className="vehicle-detail-line" d="M31 55h110m-104 0v7m99-7v7" />
      )}
      {vehicle.id === 'reefer-truck' && (
        <g className="vehicle-reefer">
          <rect x="22" y="24" width="23" height="12" rx="2" />
          <path d="M27 27v6m5-6v6m5-6v6" />
        </g>
      )}
      <path
        className="vehicle-cab"
        d="M146 47h29l18 20v12h-47z"
      />
      <path className="vehicle-window" d="M159 51h14l14 14h-28z" />
      <path className="vehicle-chassis" d="M21 75h177v5H21z" />
      {shape.wheels.map((wheel) => (
        <g key={wheel}>
          <circle className="vehicle-wheel" cx={wheel} cy="80" r="11" />
          <circle className="vehicle-wheel-hub" cx={wheel} cy="80" r="4" />
        </g>
      ))}
    </svg>
  )
}

function FleetCard({ vehicle, onBook }) {
  return (
    <article className="fleet-card">
      <div className="fleet-vehicle-wrap">
        <VehicleGraphic vehicle={vehicle} />
        {vehicle.temperatureRange && (
          <span className="fleet-temperature">{vehicle.temperatureRange}</span>
        )}
      </div>
      <h3 className="fleet-name">{vehicle.name}</h3>
      <p className="fleet-specs">
        <span>{vehicle.capacity}</span>
        <span aria-hidden="true">·</span>
        <span>{vehicle.dimensions}</span>
      </p>
      <p className="fleet-best-for">
        <span>Best for</span> {vehicle.bestFor}
      </p>
      <p className="fleet-price">
        <span>Starts at</span>
        <strong>₹{vehicle.baseFare.toLocaleString('en-IN')}</strong>
      </p>
      <Button
        className="fleet-book-button"
        icon={<ArrowRight size={17} aria-hidden="true" />}
        onClick={() => onBook(vehicle.id)}
        aria-label={`Book now: ${vehicle.name}`}
      >
        Book now
      </Button>
    </article>
  )
}

function Fleet() {
  const navigate = useNavigate()

  function handleBook(vehicleId) {
    openQuote({ vehicleId, navigate })
  }

  return (
    <Section
      id="fleet"
      tone="dark"
      eyebrow="Our fleet"
      title="Right-sized vehicles for every load"
    >
      <div className="fleet-grid" role="list" aria-label="Available Ryno vehicles">
        {fleet.map((vehicle, index) => (
          <Reveal
            className="fleet-reveal"
            delay={index * 0.06}
            key={vehicle.id}
            role="listitem"
          >
            <FleetCard vehicle={vehicle} onBook={handleBook} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

export default Fleet
