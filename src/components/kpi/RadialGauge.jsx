import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import useCountUp from './useCountUp.js'

const radius = 37
const circumference = 2 * Math.PI * radius

function RadialGauge({ value, label }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.35 })
  const shouldReduceMotion = useReducedMotion()
  const reducedMotion = shouldReduceMotion === true
  const progress = circumference * (1 - value / 100)
  const count = useCountUp(value, reducedMotion || isInView)
  const formattedCount = new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(count)

  return (
    <svg
      ref={ref}
      className="kpi-gauge"
      viewBox="0 0 100 100"
      role="img"
      aria-label={`${label} ${new Intl.NumberFormat('en-IN', {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
      }).format(value)} percent`}
    >
      <circle
        className="kpi-gauge-track"
        cx="50"
        cy="50"
        r={radius}
        fill="none"
        strokeWidth="7"
      />
      <motion.circle
        className="kpi-gauge-progress"
        cx="50"
        cy="50"
        r={radius}
        fill="none"
        strokeWidth="7"
        strokeDasharray={circumference}
        strokeLinecap="round"
        transform="rotate(-90 50 50)"
        initial={reducedMotion ? false : { strokeDashoffset: circumference }}
        animate={{
          strokeDashoffset: reducedMotion || isInView ? progress : circumference,
        }}
        transition={{ duration: reducedMotion ? 0 : 0.9, ease: 'easeOut' }}
      />
      <text className="kpi-gauge-value" x="50" y="52" textAnchor="middle">
        {formattedCount}
        <tspan className="kpi-gauge-unit">%</tspan>
      </text>
    </svg>
  )
}

export default RadialGauge
