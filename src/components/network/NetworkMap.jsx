import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { hubs, lanes } from '../../data/hubs.js'
import { hubPositions, outlinePath, viewBox } from '../../data/indiaMap.js'

const viewWidth = 640
const surfaceLanes = lanes.filter((lane) => lane.type === 'surface')
const pulseLaneIds = surfaceLanes.slice(0, 8).map((lane) => `${lane.from}-${lane.to}-${lane.type}`)
const numberFormat = new Intl.NumberFormat('en-IN')

function getLanePath(lane, index) {
  const start = hubPositions[lane.from]
  const end = hubPositions[lane.to]
  const dx = end.x - start.x
  const dy = end.y - start.y
  const distance = Math.hypot(dx, dy) || 1
  const bend = distance * (lane.type === 'air' ? 0.26 : 0.12)
  const side = index % 2 === 0 ? 1 : -1
  const control = {
    x: (start.x + end.x) / 2 + (-dy / distance) * bend * side,
    y: (start.y + end.y) / 2 + (dx / distance) * bend * side,
  }

  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} Q ${control.x.toFixed(2)} ${control.y.toFixed(2)} ${end.x.toFixed(2)} ${end.y.toFixed(2)}`
}

function NetworkMap({ selectedHubId, onSelectHub }) {
  const mapRef = useRef(null)
  const svgRef = useRef(null)
  const mapVisible = useInView(mapRef, { amount: 0.01 })
  const hasBeenInView = useInView(mapRef, { once: true, amount: 0.12 })
  const shouldReduceMotion = useReducedMotion()
  const reducedMotion = shouldReduceMotion === true
  const [previewHubId, setPreviewHubId] = useState(null)
  const [mapScale, setMapScale] = useState(1)
  const [visibleLayers, setVisibleLayers] = useState({ surface: true, air: true })
  const activeHubId = previewHubId || selectedHubId
  const lanePaths = useMemo(() => lanes.map((lane, index) => ({
    ...lane,
    id: `${lane.from}-${lane.to}-${lane.type}`,
    path: getLanePath(lane, index),
  })), [])
  const activeConnections = useMemo(
    () => new Set(lanes.filter((lane) => lane.from === activeHubId || lane.to === activeHubId)
      .map((lane) => `${lane.from}-${lane.to}-${lane.type}`)),
    [activeHubId],
  )

  useEffect(() => {
    if (!svgRef.current || typeof ResizeObserver === 'undefined') return undefined
    const svg = svgRef.current
    const updateScale = () => {
      const width = svg.getBoundingClientRect().width
      if (width > 0) setMapScale(width / viewWidth)
    }
    const observer = new ResizeObserver(updateScale)
    observer.observe(svg)
    updateScale()
    return () => observer.disconnect()
  }, [])

  function handleNodeKeyDown(event, hubId) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onSelectHub(hubId)
    }
  }

  function toggleLayer(layer) {
    setVisibleLayers((current) => ({ ...current, [layer]: !current[layer] }))
  }

  return (
    <div className="network-map-frame" ref={mapRef}>
      <div className="network-map-header">
        <p>{hubs.length} hubs, {lanes.length} lanes, one network</p>
        <div className="network-map-layers" role="group" aria-label="Map lane layers">
          {['surface', 'air'].map((layer) => (
            <button
              key={layer}
              type="button"
              aria-pressed={visibleLayers[layer]}
              className={visibleLayers[layer] ? 'is-active' : ''}
              onClick={() => toggleLayer(layer)}
            >
              {layer === 'surface' ? 'Surface' : 'Air'}
            </button>
          ))}
        </div>
      </div>
      <svg
        ref={svgRef}
        className="network-map"
        viewBox={viewBox}
        role="group"
        aria-label="India logistics network with 14 hubs and 21 surface and air lanes"
      >
        <defs>
          <pattern
            id="network-dot-grid"
            width={9 / mapScale}
            height={9 / mapScale}
            patternUnits="userSpaceOnUse"
          >
            <circle
              cx={1 / mapScale}
              cy={1 / mapScale}
              r={0.8 / mapScale}
              fill="var(--navy-700)"
              fillOpacity="0.16"
            />
          </pattern>
          <clipPath id="network-india-clip">
            <path d={outlinePath} fillRule="evenodd" clipRule="evenodd" />
          </clipPath>
        </defs>
        <g aria-hidden="true">
          <motion.path
            className="network-india-outline"
            d={outlinePath}
            fillRule="evenodd"
            pathLength="1"
            strokeDasharray="1"
            initial={reducedMotion ? false : { strokeDashoffset: 1 }}
            animate={{ strokeDashoffset: reducedMotion || hasBeenInView ? 0 : 1 }}
            transition={{ strokeDashoffset: { duration: reducedMotion ? 0 : 1.2, ease: 'easeInOut' } }}
          />
          <motion.rect
            className="network-india-dots"
            width="640"
            height="720"
            fill="url(#network-dot-grid)"
            clipPath="url(#network-india-clip)"
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: reducedMotion || hasBeenInView ? 1 : 0 }}
            transition={{ opacity: { duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : 1.1 } }}
          />
        </g>
        <g className="network-lanes" aria-hidden="true">
          {lanePaths.map((lane, index) => {
            if (!visibleLayers[lane.type]) return null
            const isConnected = activeConnections.has(lane.id)
            const className = [
              'network-lane',
              lane.type === 'air' ? 'is-air' : 'is-surface',
              isConnected ? 'is-connected' : '',
            ].filter(Boolean).join(' ')
            return (
              <motion.path
                key={lane.id}
                id={`lane-${lane.id}`}
                d={lane.path}
                className={className}
                pathLength="1"
                initial={reducedMotion ? false : { pathLength: 0 }}
                animate={{ pathLength: reducedMotion || hasBeenInView ? 1 : 0 }}
                transition={{
                  pathLength: {
                    duration: reducedMotion ? 0 : 0.75,
                    delay: reducedMotion ? 0 : 1.55 + index * 0.035,
                  },
                }}
                data-lane-id={lane.id}
                data-connected={isConnected ? 'true' : 'false'}
              />
            )
          })}
        </g>
        {!reducedMotion && mapVisible && visibleLayers.surface && (
          <g className="network-pulses" aria-hidden="true">
            {pulseLaneIds.map((laneId) => {
              const lane = lanePaths.find((item) => item.id === laneId)
              const duration = 4.8 + (lane.km % 5) * 0.45
              const delay = (lane.km % 7) * 0.18
              return (
                <g key={`pulse-${lane.id}`}>
                  <circle
                    className="network-pulse-trail is-faint"
                    r="3.2"
                  >
                    <animateMotion dur={`${duration}s`} begin={`${delay + 0.18}s`} repeatCount="indefinite" rotate="auto">
                      <mpath href={`#lane-${lane.id}`} />
                    </animateMotion>
                  </circle>
                  <circle
                    className="network-pulse-trail"
                    r="3.8"
                  >
                    <animateMotion dur={`${duration}s`} begin={`${delay + 0.09}s`} repeatCount="indefinite" rotate="auto">
                      <mpath href={`#lane-${lane.id}`} />
                    </animateMotion>
                  </circle>
                  <circle
                    className="network-pulse"
                    r="2.6"
                  >
                    <animateMotion dur={`${duration}s`} begin={`${delay}s`} repeatCount="indefinite" rotate="auto">
                      <mpath href={`#lane-${lane.id}`} />
                    </animateMotion>
                  </circle>
                </g>
              )
            })}
          </g>
        )}
        <g className="network-hubs">
          {hubs.map((hub, index) => {
            const position = hubPositions[hub.id]
            const selected = selectedHubId === hub.id
            const showLabel = hub.type === 'gateway' || selected || activeHubId === hub.id
            const radius = hub.type === 'gateway' ? 8 : hub.type === 'regional' ? 6.5 : 5
            const tooltipX = position.x > 420 ? -166 : 17
            const tooltipY = position.y < 115 ? 17 : -65

            return (
              <g
                key={hub.id}
                className={`network-hub is-${hub.type}${selected ? ' is-selected' : ''}`}
                transform={`translate(${position.x} ${position.y})`}
                role="button"
                tabIndex={0}
                aria-label={`${hub.name}, ${hub.central ? 'central ' : ''}${hub.type} hub, ${numberFormat.format(hub.dailyParcels)} daily parcels`}
                aria-pressed={selected}
                onClick={() => onSelectHub(hub.id)}
                onKeyDown={(event) => handleNodeKeyDown(event, hub.id)}
                onMouseEnter={() => setPreviewHubId(hub.id)}
                onMouseLeave={() => setPreviewHubId(null)}
                onFocus={() => setPreviewHubId(hub.id)}
                onBlur={() => setPreviewHubId(null)}
              >
                <motion.g
                  className="network-hub-art"
                  initial={reducedMotion ? false : { scale: 0, opacity: 0 }}
                  animate={{
                    scale: reducedMotion || hasBeenInView ? 1 : 0,
                    opacity: reducedMotion || hasBeenInView ? 1 : 0,
                  }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.35,
                    delay: reducedMotion ? 0 : 2.45 + index * 0.035,
                    type: 'spring',
                    stiffness: 280,
                    damping: 22,
                  }}
                  whileHover={reducedMotion ? undefined : { scale: 1.1 }}
                >
                  <circle className="network-hub-hit" r={Math.max(48, 24 / mapScale)} aria-hidden="true" />
                  {hub.type === 'gateway' && <circle className="network-hub-outer" r={radius + 7} aria-hidden="true" />}
                  {selected && (
                    <motion.circle
                      className="network-hub-selected-ring"
                      r={radius + 11}
                      initial={reducedMotion ? false : { scale: 0.8, opacity: 0.25 }}
                      animate={reducedMotion
                        ? { scale: 1, opacity: 0.7 }
                        : mapVisible
                          ? { scale: [0.92, 1.16, 0.92], opacity: [0.5, 0.12, 0.5] }
                          : { scale: 1, opacity: 0.5 }}
                      transition={{
                        duration: reducedMotion ? 0 : 2.8,
                        repeat: reducedMotion || !mapVisible ? 0 : Infinity,
                        ease: 'easeInOut',
                      }}
                      aria-hidden="true"
                    />
                  )}
                  <circle className="network-hub-dot" r={radius} aria-hidden="true" />
                  {showLabel && (
                    <text
                      className="network-hub-label"
                      x={hub.label.dx}
                      y={hub.label.dy}
                      textAnchor={hub.label.anchor}
                      fontSize={12 / mapScale}
                      aria-hidden="true"
                    >
                      {hub.name}
                    </text>
                  )}
                  {previewHubId === hub.id && (
                    <motion.g
                      className="network-hub-tooltip"
                      transform={`translate(${tooltipX} ${tooltipY})`}
                      initial={reducedMotion ? false : { opacity: 0, y: 3 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: reducedMotion ? 0 : 0.15 }}
                      aria-hidden="true"
                    >
                      <rect width="149" height="46" rx="8" />
                      <text x="10" y="17" fontSize={10.5 / mapScale} className="network-tooltip-title">{hub.name} · {hub.type}</text>
                      <text x="10" y="34" fontSize={10 / mapScale}>{numberFormat.format(hub.dailyParcels)} parcels / day</text>
                    </motion.g>
                  )}
                </motion.g>
              </g>
            )
          })}
        </g>
      </svg>
      <ul className="network-legend" aria-label="Network map legend">
        <li><span className="network-legend-line is-surface" /> Surface trunk</li>
        <li><span className="network-legend-line is-air" /> Air lane</li>
        <li><span className="network-legend-node is-gateway" /> Gateway</li>
        <li><span className="network-legend-node is-regional" /> Regional</li>
        <li><span className="network-legend-node is-city" /> City</li>
      </ul>
    </div>
  )
}

export default NetworkMap
