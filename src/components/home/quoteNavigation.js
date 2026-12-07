export function openQuote({ vehicleId } = {}) {
  window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  window.dispatchEvent(new CustomEvent('logix:open-track', {
    detail: { tab: 'quote', vehicleId, focus: 'pickup' },
  }))
}

export function openBookingTrack(booking) {
  window.dispatchEvent(new CustomEvent('logix:open-track', {
    detail: { tab: 'track', bookingId: booking.id, booking },
  }))
}
