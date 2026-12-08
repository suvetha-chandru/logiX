import { ArrowRight } from 'lucide-react'
import { getKpis } from '../../data/kpis.js'
import KpiCard from '../kpi/KpiCard.jsx'
import Button from '../ui/Button.jsx'
import Section from '../ui/Section.jsx'

function KpiOverview() {
  const headlineKpis = getKpis('30d', 'all').slice(0, 4)

  return (
    <Section
      id="kpi-overview"
      tone="light"
      className="kpi-section"
      eyebrow="Network performance"
      title={<>Performance you can measure <span className="status-chip is-in-transit sample-data-chip">Sample data</span></>}
      subtitle="A quick view of delivery speed, service quality and fleet productivity across India."
    >
      <div className="kpi-headline-grid">
        {headlineKpis.map((kpi) => <KpiCard key={kpi.id} kpi={kpi} />)}
      </div>
      <span className="kpi-know-more">
        <Button
          className="kpi-know-more-button"
          href="/performance"
          icon={<ArrowRight size={17} aria-hidden="true" />}
        >
          Know more
        </Button>
      </span>
    </Section>
  )
}

export default KpiOverview
