export const cities = [
  { id: 'chennai', name: 'Chennai', coordinates: [13.0827, 80.2707] },
  { id: 'bengaluru', name: 'Bengaluru', coordinates: [12.9716, 77.5946] },
  { id: 'hyderabad', name: 'Hyderabad', coordinates: [17.385, 78.4867] },
  { id: 'mumbai', name: 'Mumbai', coordinates: [19.076, 72.8777] },
  { id: 'pune', name: 'Pune', coordinates: [18.5204, 73.8567] },
  { id: 'delhi', name: 'Delhi', coordinates: [28.6139, 77.209] },
  { id: 'kolkata', name: 'Kolkata', coordinates: [22.5726, 88.3639] },
  { id: 'ahmedabad', name: 'Ahmedabad', coordinates: [23.0225, 72.5714] },
  { id: 'kochi', name: 'Kochi', coordinates: [9.9312, 76.2673] },
  { id: 'coimbatore', name: 'Coimbatore', coordinates: [11.0168, 76.9558] },
]

const distanceLookup = {
  'ahmedabad|bengaluru': 1490,
  'ahmedabad|chennai': 1810,
  'ahmedabad|coimbatore': 1770,
  'ahmedabad|delhi': 940,
  'ahmedabad|hyderabad': 875,
  'ahmedabad|kochi': 1770,
  'ahmedabad|kolkata': 2060,
  'ahmedabad|mumbai': 530,
  'ahmedabad|pune': 660,
  'bengaluru|chennai': 350,
  'bengaluru|coimbatore': 365,
  'bengaluru|delhi': 2150,
  'bengaluru|hyderabad': 570,
  'bengaluru|kochi': 550,
  'bengaluru|kolkata': 1870,
  'bengaluru|mumbai': 980,
  'bengaluru|pune': 840,
  'chennai|coimbatore': 500,
  'chennai|delhi': 2180,
  'chennai|hyderabad': 630,
  'chennai|kochi': 690,
  'chennai|kolkata': 1670,
  'chennai|mumbai': 1335,
  'chennai|pune': 1190,
  'coimbatore|delhi': 2460,
  'coimbatore|hyderabad': 900,
  'coimbatore|kochi': 190,
  'coimbatore|kolkata': 2020,
  'coimbatore|mumbai': 1190,
  'coimbatore|pune': 1050,
  'delhi|hyderabad': 1560,
  'delhi|kochi': 2720,
  'delhi|kolkata': 1530,
  'delhi|mumbai': 1420,
  'delhi|pune': 1470,
  'hyderabad|kochi': 1080,
  'hyderabad|kolkata': 1180,
  'hyderabad|mumbai': 710,
  'hyderabad|pune': 560,
  'kochi|kolkata': 2350,
  'kochi|mumbai': 1360,
  'kochi|pune': 1200,
  'kolkata|mumbai': 1960,
  'kolkata|pune': 1870,
  'mumbai|pune': 150,
}

function getDistanceKm(fromCity, toCity) {
  const from = cities.find((city) => city.id === fromCity || city.name === fromCity)
  const to = cities.find((city) => city.id === toCity || city.name === toCity)

  if (!from || !to) return 0
  if (from.id === to.id) return 0

  const pairKey = [from.id, to.id].sort().join('|')
  if (distanceLookup[pairKey]) return distanceLookup[pairKey]

  const toRadians = (degrees) => (degrees * Math.PI) / 180
  const [fromLat, fromLng] = from.coordinates.map(toRadians)
  const [toLat, toLng] = to.coordinates.map(toRadians)
  const latDelta = toLat - fromLat
  const lngDelta = toLng - fromLng
  const haversine =
    Math.sin(latDelta / 2) ** 2 +
    Math.cos(fromLat) * Math.cos(toLat) * Math.sin(lngDelta / 2) ** 2
  const straightLineKm = 6371 * 2 * Math.atan2(Math.sqrt(haversine), Math.sqrt(1 - haversine))

  return Math.round((straightLineKm * 1.3) / 10) * 10
}

export { getDistanceKm }
export default cities
