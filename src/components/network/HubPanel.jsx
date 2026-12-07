import { ArrowDownRight, ArrowUpRight, CircleDot, Clock3 } from 'lucide-react'
import { hubs, lanes } from '../../data/hubs.js'

const numberFormat = new Intl.NumberFormat('en-IN')

function HubPanel({ hub }) {
  const connectedLanes = lanes.filter((lane) => lane.from === hub.id || lane.to === hub.id)

  return (
    <section className="network-hub-panel" aria-labelledby="selected-hub-title">
      <p className="network-panel-kicker">
        {hub.central ? 'Central zero-mile hub' : `${hub.region} region hub`}
      </p>
      <div className="network-panel-title-row">
        <h3 id="selected-hub-title">{hub.name}</h3>
        <span className={`network-type-badge is-${hub.type}`}>{hub.type} hub</span>
      </div>
      <p className="network-hub-region">{hub.region.charAt(0).toUpperCase() + hub.region.slice(1)} India operations</p>

      <div className="network-hub-metrics">
        <div>
          <span>Daily parcels</span>
          <strong>{numberFormat.format(hub.dailyParcels)}</strong>
        </div>
        <div>
          <span>Pincodes served</span>
          <strong>{numberFormat.format(hub.pincodesServed)}</strong>
        </div>
        <div>
          <span>Warehouses</span>
          <strong>{numberFormat.format(hub.warehouses)}</strong>
        </div>
        <div>
          <span>Sort capacity / day</span>
          <strong>{numberFormat.format(hub.sortCapacity)}</strong>
        </div>
      </div>

      <div className="network-lane-list">
        <h4>Connected lanes <span>{connectedLanes.length}</span></h4>
        {connectedLanes.length ? (
          <ul>
            {connectedLanes.map((lane) => {
              const from = hubs.find((item) => item.id === lane.from)
              const to = hubs.find((item) => item.id === lane.to)
              const DirectionIcon = lane.from === hub.id ? ArrowUpRight : ArrowDownRight
              return (
                <li key={`${lane.from}-${lane.to}-${lane.type}`}>
                  <div className="network-lane-route">
                    <DirectionIcon size={16} aria-hidden="true" />
                    <span>{from.name}</span>
                    <span className="network-lane-separator" aria-hidden="true">→</span>
                    <span>{to.name}</span>
                    <span className={`network-lane-type is-${lane.type}`}>{lane.type}</span>
                  </div>
                  <span className="network-lane-meta">
                    <span>{numberFormat.format(lane.km)} km</span>
                    <span><Clock3 size={13} aria-hidden="true" /> {lane.transit}</span>
                  </span>
                </li>
              )
            })}
          </ul>
        ) : (
          <p className="network-no-lanes"><CircleDot size={15} aria-hidden="true" /> Feeder connectivity via the regional trunk network.</p>
        )}
      </div>
    </section>
  )
}

export default HubPanel
