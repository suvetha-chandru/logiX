import KpiSection from '../components/kpi/KpiSection.jsx'
import NetworkSection from '../components/network/NetworkSection.jsx'
import usePageMeta from '../hooks/usePageMeta.js'

function PerformancePage() {
  usePageMeta('Performance | Ryno', 'Measure delivery speed, service quality and fleet productivity across the Ryno network.')

  return (
    <>
      <KpiSection />
      <NetworkSection />
    </>
  )
}

export default PerformancePage
