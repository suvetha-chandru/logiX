export const rangeOptions = [
  { id: 'today', label: 'Today', previousLabel: 'previous day' },
  { id: '7d', label: '7D', previousLabel: 'previous 7 days' },
  { id: '30d', label: '30D', previousLabel: 'previous 30 days' },
  { id: 'ytd', label: 'YTD', previousLabel: 'previous year' },
]

export const regionOptions = [
  { id: 'all', label: 'All India' }, { id: 'north', label: 'North' }, { id: 'south', label: 'South' },
  { id: 'west', label: 'West' }, { id: 'east', label: 'East' },
]

const definitions = [
  { id: 'deliveries', label: 'Deliveries completed', unit: 'deliveries', precision: 0, betterWhen: 'higher', summary: 'Successfully completed consignments in the selected period.', definition: 'Consignments completed in the selected reporting period.' },
  { id: 'onTime', label: 'On-time delivery rate', unit: '%', precision: 1, betterWhen: 'higher', summary: 'Delivered within the customer-promised window.', definition: 'Shipments delivered within the promised window.' },
  { id: 'deliveryTime', label: 'Average delivery time', unit: 'days', precision: 1, betterWhen: 'lower', summary: 'Average time from pickup to delivery.', definition: 'Mean pickup-to-delivery time; lower is better.' },
  { id: 'utilisation', label: 'Fleet utilisation', unit: '%', precision: 1, betterWhen: 'higher', summary: 'Share of available fleet capacity in use.', definition: 'Used fleet capacity divided by available capacity.' },
  { id: 'firstAttempt', label: 'First-attempt delivery', unit: '%', precision: 1, betterWhen: 'higher', summary: 'Delivered successfully on the first attempt.', definition: 'Shipments delivered on their first delivery attempt.' },
  { id: 'rto', label: 'RTO rate', unit: '%', precision: 1, betterWhen: 'lower', summary: 'Consignments returned to origin.', definition: 'Returned-to-origin consignments as a share of shipments; lower is better.' },
  { id: 'damageFree', label: 'Damage-free delivery', unit: '%', precision: 1, betterWhen: 'higher', summary: 'Delivered without reported damage.', definition: 'Shipments delivered without a damage exception.' },
  { id: 'emptyRun', label: 'Empty-run (deadhead)', unit: '%', precision: 1, betterWhen: 'lower', summary: 'Distance travelled without a load.', definition: 'Unloaded vehicle kilometres as a share of total kilometres; lower is better.' },
  { id: 'hubDwell', label: 'Hub dwell time', unit: 'hours', precision: 1, betterWhen: 'lower', summary: 'Average time freight waits at a hub.', definition: 'Average time between hub scan-in and scan-out; lower is better.' },
  { id: 'carbon', label: 'Carbon intensity', unit: 'gCO₂e / t-km', precision: 1, betterWhen: 'lower', summary: 'Estimated emissions per tonne-kilometre.', definition: 'Estimated CO₂e emitted per tonne-kilometre; lower is better.' },
]

const rangeData = {
  today: { deliveries: [42180, 41600], onTime: [96.8, 96.5], deliveryTime: [1.7, 1.8], utilisation: [84.2, 82.9], firstAttempt: [93.4, 92.8], rto: [4.3, 4.6], damageFree: [98.2, 97.9], emptyRun: [8.4, 8.9], hubDwell: [3.1, 3.3], carbon: [72.4, 74.1], expressHours: [28.4, 29.1] },
  '7d': { deliveries: [294560, 289800], onTime: [96.6, 96.2], deliveryTime: [1.8, 1.9], utilisation: [83.8, 82.5], firstAttempt: [93.1, 92.5], rto: [4.5, 4.8], damageFree: [98.0, 97.7], emptyRun: [8.7, 9.2], hubDwell: [3.2, 3.5], carbon: [73.2, 74.8], expressHours: [29.1, 29.8] },
  '30d': { deliveries: [1210842, 1193000], onTime: [96.4, 96.1], deliveryTime: [1.8, 1.9], utilisation: [83.5, 82.7], firstAttempt: [92.9, 92.4], rto: [4.7, 5.0], damageFree: [97.8, 97.5], emptyRun: [9.1, 9.6], hubDwell: [3.4, 3.6], carbon: [74.0, 75.3], expressHours: [29.6, 30.2] },
  ytd: { deliveries: [13240000, 12890000], onTime: [96.1, 95.8], deliveryTime: [1.9, 2.0], utilisation: [82.8, 81.9], firstAttempt: [92.4, 91.8], rto: [5.1, 5.5], damageFree: [97.4, 97.0], emptyRun: [9.8, 10.4], hubDwell: [3.7, 4.0], carbon: [76.2, 78.1], expressHours: [31.0, 31.8] },
}

const regions = {
  north: { share: .24, previousShare: .24, offsets: { onTime: .2, deliveryTime: -.1, utilisation: .7 }, previousOffsets: { onTime: .1, deliveryTime: 0, utilisation: .3 } },
  south: { share: .29, previousShare: .28, offsets: { onTime: .4, deliveryTime: -.2, utilisation: 1.1 }, previousOffsets: { onTime: .2, deliveryTime: -.1, utilisation: .5 } },
  west: { share: .27, previousShare: .27, offsets: { onTime: -.1, deliveryTime: .1, utilisation: .4 }, previousOffsets: { onTime: -.2, deliveryTime: .1, utilisation: .2 } },
  east: { share: .20, previousShare: .21, offsets: { onTime: -.4, deliveryTime: .2, utilisation: -.6 }, previousOffsets: { onTime: -.3, deliveryTime: .2, utilisation: -.4 } },
}

function seededRandom(seedText) {
  let seed = [...seedText].reduce((hash, character) => ((hash << 5) - hash + character.charCodeAt(0)) | 0, 2166136261)
  return () => { seed = (seed * 1664525 + 1013904223) | 0; return (seed >>> 0) / 4294967296 }
}

function makeSeries(value, definition, range, region) {
  const random = seededRandom(`${definition.id}-${range}-${region}`)
  const spread = definition.betterWhen === 'lower' ? Math.max(value * .08, .2) : Math.max(value * .025, .2)
  const series = Array.from({ length: 12 }, (_, index) => value + (random() - .5) * spread + Math.sin(index / 2) * spread * .2)
  series[series.length - 1] = Number(value.toFixed(definition.precision))
  return series.map((entry) => Number(entry.toFixed(definition.precision)))
}

export function getKpis(range = '30d', region = 'all') {
  if (!rangeData[range]) throw new RangeError(`Unsupported KPI range: ${range}`)
  if (region !== 'all' && !regions[region]) throw new RangeError(`Unsupported KPI region: ${region}`)
  const period = rangeData[range]
  const selectedRegion = regions[region]
  const offset = selectedRegion?.offsets || {}
  const previousOffset = selectedRegion?.previousOffsets || {}
  const selectedRange = rangeOptions.find((option) => option.id === range)
  return definitions.map((definition) => {
    const [baseValue, basePrevious] = period[definition.id]
    let value = baseValue
    let previousValue = basePrevious
    if (definition.id === 'deliveries' && selectedRegion) { value = Math.round(baseValue * selectedRegion.share); previousValue = Math.round(basePrevious * selectedRegion.previousShare) }
    else if (selectedRegion) { value += offset[definition.id] || 0; previousValue += previousOffset[definition.id] || 0 }
    if (definition.id === 'onTime' && selectedRegion) value = Math.min(97.6, Math.max(94.8, value))
    return { ...definition, value, previousValue, series: makeSeries(value, definition, range, region), previousLabel: selectedRange.previousLabel, ...(definition.id === 'deliveryTime' ? { expressHours: period.expressHours[0] + (offset.expressHours || 0), previousExpressHours: period.expressHours[1] + (previousOffset.expressHours || 0) } : {}) }
  })
}

export default getKpis('30d', 'all')
