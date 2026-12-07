import { useEffect, useRef, useState } from 'react'
import { animate, useReducedMotion } from 'framer-motion'

function useCountUp(value, isInView, duration = 0.9) {
  const shouldReduceMotion = useReducedMotion()
  const reducedMotion = shouldReduceMotion === true
  const [displayValue, setDisplayValue] = useState(0)
  const currentValue = useRef(0)

  useEffect(() => {
    if (reducedMotion) {
      currentValue.current = value
      setDisplayValue(value)
      return undefined
    }

    if (!isInView) return undefined

    const controls = animate(currentValue.current, value, {
      duration,
      ease: 'easeOut',
      onUpdate: (latest) => {
        currentValue.current = latest
        setDisplayValue(latest)
      },
    })

    return () => controls.stop()
  }, [duration, isInView, reducedMotion, value])

  return reducedMotion ? value : displayValue
}

export default useCountUp
