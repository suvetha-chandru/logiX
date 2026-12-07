import { useRef } from 'react'
import { useInView } from 'framer-motion'
import useCountUp from './useCountUp.js'

function CountUp({ value, decimals = 0, className = '', ...props }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.25 })
  const displayValue = useCountUp(value, isInView)
  const formattedValue = new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(displayValue)

  return (
    <span ref={ref} className={className} {...props}>
      {formattedValue}
    </span>
  )
}

export default CountUp
