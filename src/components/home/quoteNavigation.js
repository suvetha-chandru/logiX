export function openQuote({ vehicleId, navigate } = {}) {
  if (window.location.pathname !== '/' && navigate) {
    navigate('/', { state: { openTab: 'quote', vehicleId } })
    return
  }

  window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  window.dispatchEvent(new CustomEvent('ryno:open-track', {
    detail: { tab: 'quote', vehicleId, focus: 'pickup' },
  }))
}

export function openBookingTrack(booking) {
  window.dispatchEvent(new CustomEvent('ryno:open-track', {
    detail: { tab: 'track', bookingId: booking.id, booking },
  }))
}
