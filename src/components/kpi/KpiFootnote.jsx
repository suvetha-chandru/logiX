import { useEffect, useState } from 'react'

function KpiFootnote({ kpis }) {
  const [isDesktop, setIsDesktop] = useState(() => window.innerWidth >= 900)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 900px)')
    const updateViewport = (event) => setIsDesktop(event.matches)
    setIsDesktop(mediaQuery.matches)
    mediaQuery.addEventListener('change', updateViewport)
    return () => mediaQuery.removeEventListener('change', updateViewport)
  }, [])

  return (
    <div className="kpi-footnote">
      <details open={isDesktop}>
        <summary>How we calculate these</summary>
        <ul className="kpi-definitions">
          {kpis.map((kpi) => (
            <li key={kpi.id}>
              <strong>{kpi.label}:</strong> {kpi.definition}
            </li>
          ))}
        </ul>
      </details>
      <p>Illustrative sample data for demonstration.</p>
    </div>
  )
}

export default KpiFootnote
