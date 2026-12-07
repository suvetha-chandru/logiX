import { CheckCircle2, MapPin, TriangleAlert, Truck } from 'lucide-react'

const statusDetails = {
  'in transit': {
    label: 'In Transit',
    className: 'in-transit',
    Icon: Truck,
  },
  'out for delivery': {
    label: 'Out for Delivery',
    className: 'out-for-delivery',
    Icon: MapPin,
  },
  delivered: {
    label: 'Delivered',
    className: 'delivered',
    Icon: CheckCircle2,
  },
  delayed: {
    label: 'Delayed',
    className: 'delayed',
    Icon: TriangleAlert,
  },
}

function StatusChip({ status }) {
  const details = statusDetails[status.toLowerCase()] || statusDetails['in transit']
  const { Icon } = details

  return (
    <span className={`status-chip is-${details.className}`}>
      <Icon size={14} strokeWidth={2.25} aria-hidden="true" />
      <span>{details.label}</span>
    </span>
  )
}

export default StatusChip
