import CountUp from './CountUp.jsx'
import RadialGauge from './RadialGauge.jsx'
import Sparkline from './Sparkline.jsx'
import { getKpiDelta } from './kpiUtils.js'

function KpiCard({ kpi }) {
  const delta = getKpiDelta(kpi)
  const isGauge = kpi.id === 'onTime' || kpi.id === 'utilisation'

  return (
    <article className="kpi-card kpi-card-headline" aria-labelledby={`kpi-${kpi.id}`}>
      <div className="kpi-card-copy">
        <h3 id={`kpi-${kpi.id}`} className="kpi-card-label">{kpi.label}</h3>
        <div className="kpi-number">
          <CountUp value={kpi.value} decimals={kpi.precision} aria-hidden="true" />
          <span className="kpi-unit">{kpi.unit}</span>
          <span className="sr-only">
            {new Intl.NumberFormat('en-IN', {
              minimumFractionDigits: kpi.precision,
              maximumFractionDigits: kpi.precision,
            }).format(kpi.value)} {kpi.unit}
          </span>
        </div>
        <p className="kpi-delta-row">
          <span className={`kpi-delta is-${delta.tone}`}>
            <delta.Icon size={14} strokeWidth={2.5} aria-hidden="true" />
            <span>{delta.text}</span>
          </span>
        </p>
        <p className="kpi-summary">{kpi.summary}</p>
        {kpi.id === 'deliveryTime' && (
          <p className="kpi-express">
            Express average <strong>{kpi.expressHours.toFixed(1)} h</strong>
          </p>
        )}
      </div>
      <div className="kpi-visual">
        {isGauge
          ? <RadialGauge value={kpi.value} label={kpi.label} />
          : <Sparkline series={kpi.series} />}
      </div>
    </article>
  )
}

export default KpiCard
