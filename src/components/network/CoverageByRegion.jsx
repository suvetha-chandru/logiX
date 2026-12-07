import hubs from '../../data/hubs.js'

const regions = [['north', 'North'], ['south', 'South'], ['west', 'West'], ['east', 'East']]

function CoverageByRegion() {
  const totals = regions.map(([id, label]) => {
    const regionHubs = hubs.filter((hub) => hub.region === id)
    return { id, label, hubs: regionHubs.length, warehouses: regionHubs.reduce((sum, hub) => sum + hub.warehouses, 0), pincodes: regionHubs.reduce((sum, hub) => sum + hub.pincodesServed, 0) }
  })
  const maxHubs = Math.max(...totals.map((region) => region.hubs))
  return <section className="network-coverage" aria-labelledby="coverage-title"><p className="network-card-eyebrow">Network reach</p><h3 id="coverage-title">Coverage by region</h3><div className="coverage-grid">
    {totals.map((region) => <div className="coverage-region" key={region.id}><div className="coverage-region-heading"><strong>{region.label}</strong><span>{region.hubs} hubs</span></div><div className="coverage-bar" aria-hidden="true"><span style={{ width: `${Math.max(10, (region.hubs / maxHubs) * 100)}%` }} /></div><dl><div><dt>Warehouses</dt><dd>{region.warehouses}</dd></div><div><dt>Pincodes</dt><dd>{region.pincodes.toLocaleString('en-IN')}</dd></div></dl></div>)}
  </div><p className="network-service-levels"><strong>Service levels:</strong> Express 24 to 72 h · Surface 3 to 5 days · Air next-day metro.</p></section>
}

export default CoverageByRegion
