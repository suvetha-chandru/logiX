import { Component, lazy, Suspense, useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import Section from '../ui/Section.jsx'

const DeliverySceneCanvas = lazy(() => import('./DeliverySceneCanvas.jsx'))

class SceneErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error) {
    console.error('The Ryno delivery scene could not be rendered.', error)
  }

  render() {
    return this.state.hasError ? this.props.fallback : this.props.children
  }
}

function StaticDeliveryIllustration() {
  return (
    <svg className="delivery-scene-static" viewBox="0 0 420 230" role="img" aria-label="Delivery partner riding a scooter with parcels">
      <path className="delivery-road" d="M20 196h380" />
      <circle className="delivery-wheel" cx="138" cy="170" r="27" />
      <circle className="delivery-wheel" cx="282" cy="170" r="27" />
      <path className="delivery-bike" d="M138 170l54-42 44 42m-44-42l22-26m-22 26h-28m72 42l28-68m-28 68h44" />
      <path className="delivery-rider" d="M194 111l18-34 22 10 17 30m-39-40l-8-22m8 22l-25 2" />
      <circle className="delivery-head" cx="202" cy="45" r="12" />
      <rect className="delivery-box delivery-box-orange" x="245" y="60" width="42" height="34" rx="3" />
      <rect className="delivery-box delivery-box-navy" x="245" y="94" width="42" height="27" rx="3" />
      <rect className="delivery-box delivery-box-orange" x="245" y="121" width="42" height="20" rx="3" />
    </svg>
  )
}

function DeliveryScene() {
  const [isVisible, setIsVisible] = useState(false)
  const [hasBeenVisible, setHasBeenVisible] = useState(false)
  const [hasContextError, setHasContextError] = useState(false)
  const shouldReduceMotion = useReducedMotion()
  const slotRef = useRef(null)

  useEffect(() => {
    const slot = slotRef.current
    if (!slot) return undefined
    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true)
      setHasBeenVisible(true)
      return undefined
    }

    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(entry.isIntersecting)
      if (entry.isIntersecting) setHasBeenVisible(true)
    }, { threshold: 0.1 })
    observer.observe(slot)
    return () => observer.disconnect()
  }, [])

  const showStatic = shouldReduceMotion || hasContextError || !hasBeenVisible || !isVisible

  return (
    <Section
      id="delivery-scene"
      className="delivery-scene-section"
      eyebrow="The last mile"
      title="Delivered to your doorstep"
      subtitle="A visible, dependable hand-off from our network to your door."
    >
      <div className="delivery-scene-canvas" ref={slotRef} aria-hidden="true">
        {showStatic ? (
          <StaticDeliveryIllustration />
        ) : (
          <SceneErrorBoundary fallback={<StaticDeliveryIllustration />}>
            <Suspense fallback={<StaticDeliveryIllustration />}>
              {isVisible && <DeliverySceneCanvas isVisible={isVisible} onContextLost={() => setHasContextError(true)} />}
            </Suspense>
          </SceneErrorBoundary>
        )}
      </div>
    </Section>
  )
}

export default DeliveryScene
