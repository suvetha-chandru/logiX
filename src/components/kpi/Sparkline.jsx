import { useRef } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'

function buildLine(series) {
  const min = Math.min(...series)
  const max = Math.max(...series)
  const range = max - min || 1

  return series.map((value, index) => {
    const x = (index / (series.length - 1)) * 116 + 2
    const y = 34 - ((value - min) / range) * 28
    return `${index === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`
  }).join(' ')
}

function Sparkline({ series, className = '' }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.35 })
  const shouldReduceMotion = useReducedMotion()
  const reducedMotion = shouldReduceMotion === true
  const line = buildLine(series)
  const area = `${line} L 118 40 L 2 40 Z`
  const min = Math.min(...series)
  const max = Math.max(...series)
  const range = max - min || 1
  const finalY = 34 - ((series[series.length - 1] - min) / range) * 28
  const visible = reducedMotion || isInView

  return (
    <svg
      ref={ref}
      className={`kpi-sparkline${className ? ` ${className}` : ''}`}
      viewBox="0 0 120 40"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <AnimatePresence mode="sync">
        <motion.path
          key={`area-${area}`}
          className="kpi-sparkline-area"
          d={area}
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: visible ? 0.58 : 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.35, ease: 'easeOut' }}
        />
        <motion.path
          key={`line-${line}`}
          className="kpi-sparkline-line"
          d={line}
          fill="none"
          initial={reducedMotion ? false : { opacity: 0, pathLength: 0 }}
          animate={{ opacity: visible ? 1 : 0, pathLength: visible ? 1 : 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.55, ease: 'easeOut' }}
        />
        <circle className="kpi-sparkline-dot" cx="118" cy={finalY} r="3.5" />
      </AnimatePresence>
    </svg>
  )
}

export default Sparkline
