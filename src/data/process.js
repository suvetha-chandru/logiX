const process = [
  {
    id: 'book',
    title: 'Book',
    phase: 'Booking',
    description: 'Place an order and receive an LR / consignment note while the e-way bill is prepared.',
    captured: 'Order details, LR number and e-way bill',
    typicalTime: 'Under 5 min',
  },
  {
    id: 'pickup',
    title: 'Pickup',
    phase: 'First mile',
    description: 'The driver confirms pickup with an app OTP and verifies shipment weight and piece count.',
    captured: 'Pickup OTP, verified weight and pieces',
    typicalTime: '2–4 h',
  },
  {
    id: 'line-haul',
    title: 'Line-haul',
    phase: 'Middle mile',
    description: 'FTL or LTL freight moves on trunk routes with live GPS tracking and geofence alerts.',
    captured: 'GPS location pings and geofence events',
    typicalTime: '12–36 h',
  },
  {
    id: 'hub-sort',
    title: 'Hub sort',
    phase: 'Middle mile',
    description: 'At the hub, freight is cross-docked, scanned in and out, then bagged by destination pincode.',
    captured: 'Scan-in, scan-out and destination pincode',
    typicalTime: '2–6 h',
  },
  {
    id: 'last-mile',
    title: 'Last mile',
    phase: 'Last mile',
    description: 'Route-optimised delivery runs prioritise OTP-verified, first-attempt doorstep delivery.',
    captured: 'Delivery run, OTP and attempt status',
    typicalTime: '4–10 h',
  },
  {
    id: 'proof-of-delivery',
    title: 'Proof of delivery',
    phase: 'Delivery close-out',
    description: 'An e-POD records signature or OTP and photo, followed by invoice and COD reconciliation.',
    captured: 'e-POD, invoice and COD reconciliation',
    typicalTime: 'Instant',
  },
]

export default process
