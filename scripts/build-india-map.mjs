import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { hubs } from '../src/data/hubs.js'

const sourcePath = resolve(dirname(fileURLToPath(import.meta.url)), 'data/india.geojson')
const outputPath = resolve(dirname(fileURLToPath(import.meta.url)), '../src/data/indiaMap.js')
const width = 640
const height = 720
const padding = 34
const simplifyTolerance = 0.001

function projectRaw([lng, lat]) {
  const clampedLat = Math.max(-85, Math.min(85, lat))
  return [lng * Math.PI / 180, Math.log(Math.tan(Math.PI / 4 + clampedLat * Math.PI / 360))]
}

function pointLineDistance(point, start, end) {
  const dx = end[0] - start[0]
  const dy = end[1] - start[1]
  if (dx === 0 && dy === 0) return Math.hypot(point[0] - start[0], point[1] - start[1])
  return Math.abs(dy * point[0] - dx * point[1] + end[0] * start[1] - end[1] * start[0])
    / Math.hypot(dx, dy)
}

function simplifyOpenLine(points, tolerance) {
  if (points.length <= 2) return points
  const keep = new Uint8Array(points.length)
  keep[0] = 1
  keep[points.length - 1] = 1
  const stack = [[0, points.length - 1]]
  while (stack.length) {
    const [startIndex, endIndex] = stack.pop()
    let maxDistance = tolerance
    let farthestIndex = -1
    for (let index = startIndex + 1; index < endIndex; index += 1) {
      const distance = pointLineDistance(points[index], points[startIndex], points[endIndex])
      if (distance > maxDistance) {
        maxDistance = distance
        farthestIndex = index
      }
    }
    if (farthestIndex !== -1) {
      keep[farthestIndex] = 1
      stack.push([startIndex, farthestIndex], [farthestIndex, endIndex])
    }
  }
  return points.filter((_, index) => keep[index])
}

function simplifyClosedRing(ring, tolerance) {
  const openRing = ring.length > 1
    && ring[0][0] === ring[ring.length - 1][0]
    && ring[0][1] === ring[ring.length - 1][1]
    ? ring.slice(0, -1)
    : ring
  const points = openRing.map(projectRaw)
  if (points.length < 4) return points

  let farthestIndex = 1
  let farthestDistance = 0
  for (let index = 1; index < points.length; index += 1) {
    const distance = Math.hypot(points[index][0] - points[0][0], points[index][1] - points[0][1])
    if (distance > farthestDistance) {
      farthestDistance = distance
      farthestIndex = index
    }
  }

  const firstArc = simplifyOpenLine(points.slice(0, farthestIndex + 1), tolerance)
  const secondArc = simplifyOpenLine([...points.slice(farthestIndex), points[0]], tolerance)
  return [...firstArc, ...secondArc.slice(1, -1), firstArc[0]]
}

function pointInRing([lng, lat], ring) {
  let inside = false
  for (let current = 0, previous = ring.length - 1; current < ring.length; previous = current, current += 1) {
    const [currentLng, currentLat] = ring[current]
    const [previousLng, previousLat] = ring[previous]
    const crosses = (currentLat > lat) !== (previousLat > lat)
      && lng < ((previousLng - currentLng) * (lat - currentLat)) / (previousLat - currentLat) + currentLng
    if (crosses) inside = !inside
  }
  return inside
}

const geojson = JSON.parse(await readFile(sourcePath, 'utf8'))
const feature = geojson.features?.find((item) => item.geometry?.type === 'MultiPolygon')
const provenance = Object.values(feature?.properties ?? {}).join(' ')
if (!feature || !/Survey of India/i.test(provenance)) {
  throw new Error('The downloaded boundary does not identify its source as Survey of India.')
}

const polygons = feature.geometry.coordinates
const mainland = polygons[0]?.[0]
if (!mainland || !pointInRing([74.314, 35.92], mainland) || !pointInRing([79.2, 35], mainland)) {
  throw new Error('The boundary failed the Gilgit and Aksai Chin coverage checks.')
}
const northernExtent = mainland.reduce((max, point) => Math.max(max, point[1]), -Infinity)
if (northernExtent < 37) throw new Error('The boundary northern extent does not include the full J&K/Ladakh extent.')

const selectedRings = [{ index: 0, ring: mainland }]
const projectedRings = selectedRings.map(({ ring }) => simplifyClosedRing(ring, simplifyTolerance))
const pointCount = projectedRings.reduce((sum, ring) => sum + ring.length - 1, 0)
if (pointCount < 400 || pointCount > 700) {
  throw new Error(`Simplified boundary has ${pointCount} points; expected 400–700.`)
}

const allProjectedPoints = projectedRings.flat()
const minX = Math.min(...allProjectedPoints.map(([x]) => x))
const maxX = Math.max(...allProjectedPoints.map(([x]) => x))
const minY = Math.min(...allProjectedPoints.map(([, y]) => y))
const maxY = Math.max(...allProjectedPoints.map(([, y]) => y))
const scale = Math.min((width - padding * 2) / (maxX - minX), (height - padding * 2) / (maxY - minY))
const offsetX = (width - (maxX - minX) * scale) / 2
const offsetY = (height - (maxY - minY) * scale) / 2
const fitPoint = ([x, y]) => [
  offsetX + (x - minX) * scale,
  height - offsetY - (y - minY) * scale,
]
const path = projectedRings.map((ring) => {
  const points = ring.slice(0, -1).map(fitPoint)
  return `M ${points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L ')} Z`
}).join(' ')

const hubPositions = Object.fromEntries(hubs.map((hub) => {
  if (!pointInRing([hub.lng, hub.lat], mainland)) {
    throw new Error(`${hub.name} is outside the mainland boundary.`)
  }
  const [x, y] = fitPoint(projectRaw([hub.lng, hub.lat]))
  return [hub.id, { x: Number(x.toFixed(2)), y: Number(y.toFixed(2)) }]
}))

const generated = `// Generated by scripts/build-india-map.mjs from DataMeet's Survey of India boundary data.
export const viewBox = '0 0 ${width} ${height}'
export const outlinePath = ${JSON.stringify(path)}
export const hubPositions = ${JSON.stringify(hubPositions, null, 2)}
`
await mkdir(dirname(outputPath), { recursive: true })
await writeFile(outputPath, generated, 'utf8')
console.log(`Wrote ${outputPath}`)
console.log(`Simplified outline: ${pointCount} points, ${Buffer.byteLength(generated)} bytes; northern extent ${northernExtent.toFixed(3)}°N`)
console.log(`Validated ${hubs.length} hub positions and sample points at Gilgit and Aksai Chin.`)
