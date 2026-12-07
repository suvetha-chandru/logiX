import CountUp from './CountUp.jsx'
import Sparkline from './Sparkline.jsx'
import { getKpiDelta } from './kpiUtils.js'

function MiniKpi({ kpi }) {
  const delta = getKpiDelta(kpi)

  return (
    <article className="kpi-card kpi-card-mini" aria-labelledby={`mini-kpi-${kpi.id}`}>
      <h3 className="kpi-card-label" id={`mini-kpi-${kpi.id}`}>{kpi.label}</h3>
      <div className="kpi-mini-number">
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
          <delta.Icon size={13} strokeWidth={2.5} aria-hidden="true" />
          <span>{delta.text}</span>
        </span>
      </p>
      <Sparkline series={kpi.series} className="kpi-mini-sparkline" />
    </article>
  )
}

export default MiniKpi
