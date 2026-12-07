import { useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { rangeOptions, regionOptions } from '../../data/kpis.js'

function KpiFilters({ range, region, onRangeChange, onRegionChange }) {
  const buttons = useRef([])
  const activeIndex = rangeOptions.findIndex((option) => option.id === range)
  const shouldReduceMotion = useReducedMotion()

  function handleRangeKeyDown(event, index) {
    let nextIndex = index

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (index + 1) % rangeOptions.length
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (index - 1 + rangeOptions.length) % rangeOptions.length
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = rangeOptions.length - 1
    } else {
      return
    }

    event.preventDefault()
    onRangeChange(rangeOptions[nextIndex].id)
    buttons.current[nextIndex]?.focus()
  }

  return (
    <div className="kpi-filters">
      <div className="kpi-range-control" role="radiogroup" aria-label="Reporting period">
        {rangeOptions.map((option, index) => (
          <button
            key={option.id}
            ref={(element) => { buttons.current[index] = element }}
            className={`kpi-range-option${range === option.id ? ' is-active' : ''}`}
            type="button"
            role="radio"
            aria-checked={range === option.id}
            tabIndex={range === option.id ? 0 : -1}
            onClick={() => onRangeChange(option.id)}
            onKeyDown={(event) => handleRangeKeyDown(event, index)}
          >
            {range === option.id && (
              <motion.span
                className="kpi-range-active"
                layoutId="kpi-range-active"
                transition={shouldReduceMotion
                  ? { duration: 0 }
                  : { type: 'spring', stiffness: 500, damping: 36 }}
                aria-hidden="true"
              />
            )}
            <span className="kpi-range-label">{option.label}</span>
          </button>
        ))}
      </div>
      <label className="kpi-region-control">
        <span>Region</span>
        <select
          value={region}
          onChange={(event) => onRegionChange(event.target.value)}
          aria-label="Filter by region"
        >
          {regionOptions.map((option) => (
            <option key={option.id} value={option.id}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  )
}

export default KpiFilters
