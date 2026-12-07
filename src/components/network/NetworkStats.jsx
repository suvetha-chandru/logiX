import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { networkStats } from '../../data/hubs.js'
import useCountUp from '../kpi/useCountUp.js'

const stats = [
  { id: 'cities', label: 'Cities covered', value: networkStats.cities, suffix: '' },
  { id: 'pincodes', label: 'Serviceable pincodes', value: networkStats.pincodes, suffix: '+' },
  {
    id: 'operations',
    label: 'Warehouses / sort centres',
    value: networkStats.warehouses,
    secondaryValue: networkStats.sortCentres,
    suffix: '',
  },
  { id: 'fleet', label: 'Fleet vehicles', value: networkStats.fleet, suffix: '' },
]

function NetworkStat({ stat }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.25 })
  const value = useCountUp(stat.value, inView)
  const secondary = useCountUp(stat.secondaryValue || 0, inView)
  const formatter = new Intl.NumberFormat('en-IN')

  return (
    <article className="network-stat" ref={ref}>
      <p>{stat.label}</p>
      <strong>
        {formatter.format(value)}{stat.suffix}
        {stat.secondaryValue && (
          <span> / {formatter.format(secondary)}</span>
        )}
      </strong>
    </article>
  )
}

function NetworkStats() {
  return (
    <div className="network-stats" aria-label="Network coverage statistics">
      {stats.map((stat) => <NetworkStat key={stat.id} stat={stat} />)}
    </div>
  )
}

export default NetworkStats
