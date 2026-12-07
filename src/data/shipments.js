const shipments = [
  {
    id: 'LGX2026120701',
    route: { from: 'Chennai', to: 'Bengaluru' },
    eta: '7 Dec 2026, 6:00 PM',
    vehicle: 'Tata Ace',
    lrNumber: 'LGX/LR/26/120701',
    status: 'Out for delivery',
    events: [
      { label: 'Picked up', timestamp: '2026-12-07T06:30:00+05:30', state: 'done' },
      { label: 'Reached origin hub', timestamp: '2026-12-07T08:10:00+05:30', state: 'done' },
      { label: 'Departed hub', timestamp: '2026-12-07T09:00:00+05:30', state: 'done' },
      { label: 'Reached destination hub', timestamp: '2026-12-07T14:40:00+05:30', state: 'done' },
      { label: 'Out for delivery', timestamp: '2026-12-07T15:15:00+05:30', state: 'current' },
      { label: 'Delivered', timestamp: '2026-12-07T18:00:00+05:30', state: 'pending' },
    ],
  },
  {
    id: 'LGX2026120702',
    route: { from: 'Mumbai', to: 'Pune' },
    eta: '7 Dec 2026, 4:30 PM',
    vehicle: 'Bolero Pickup',
    lrNumber: 'LGX/LR/26/120702',
    status: 'Delivered',
    events: [
      { label: 'Picked up', timestamp: '2026-12-07T07:20:00+05:30', state: 'done' },
      { label: 'Reached origin hub', timestamp: '2026-12-07T08:00:00+05:30', state: 'done' },
      { label: 'Departed hub', timestamp: '2026-12-07T09:10:00+05:30', state: 'done' },
      { label: 'Reached destination hub', timestamp: '2026-12-07T12:45:00+05:30', state: 'done' },
      { label: 'Out for delivery', timestamp: '2026-12-07T13:20:00+05:30', state: 'done' },
      { label: 'Delivered', timestamp: '2026-12-07T15:05:00+05:30', state: 'done' },
    ],
  },
  {
    id: 'LGX2026120703',
    route: { from: 'Hyderabad', to: 'Chennai' },
    eta: '8 Dec 2026, 11:00 AM',
    vehicle: '14 ft Eicher',
    lrNumber: 'LGX/LR/26/120703',
    status: 'In transit',
    events: [
      { label: 'Picked up', timestamp: '2026-12-07T08:00:00+05:30', state: 'done' },
      { label: 'Reached origin hub', timestamp: '2026-12-07T09:25:00+05:30', state: 'done' },
      { label: 'Departed hub', timestamp: '2026-12-07T10:15:00+05:30', state: 'current' },
      { label: 'Reached destination hub', timestamp: '2026-12-08T06:30:00+05:30', state: 'pending' },
      { label: 'Out for delivery', timestamp: '2026-12-08T08:00:00+05:30', state: 'pending' },
      { label: 'Delivered', timestamp: '2026-12-08T11:00:00+05:30', state: 'pending' },
    ],
  },
]

export default shipments
