import { useState } from 'react'
import { hubs } from '../../data/hubs.js'
import Section from '../ui/Section.jsx'
import NetworkMap from './NetworkMap.jsx'
import HubChips from './HubChips.jsx'
import HubPanel from './HubPanel.jsx'
import NetworkStats from './NetworkStats.jsx'
import CoverageByRegion from './CoverageByRegion.jsx'

function NetworkSection() {
  const [selectedHubId, setSelectedHubId] = useState('nagpur')
  const selectedHub = hubs.find((hub) => hub.id === selectedHubId) || hubs[8]

  return (
    <Section
      id="network"
      tone="light"
      className="network-section"
      eyebrow="Our network"
      title="One network, every pincode"
      subtitle="Gateway hubs feed regional line-haul trunks, with cross-docking and local delivery partners connecting the last mile."
    >
      <NetworkStats />
      <div className="network-layout">
        <div className="network-map-column">
          <NetworkMap selectedHubId={selectedHubId} onSelectHub={setSelectedHubId} />
          <HubChips selectedHubId={selectedHubId} onSelectHub={setSelectedHubId} />
        </div>
        <div className="network-details">
          <HubPanel hub={selectedHub} />
        </div>
      </div>
      <CoverageByRegion />
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        Selected hub: {selectedHub.name}{selectedHub.central ? ', central zero-mile hub' : ''}.
      </p>
    </Section>
  )
}

export default NetworkSection
