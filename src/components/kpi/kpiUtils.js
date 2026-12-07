import { ArrowDown, ArrowRight, ArrowUp } from 'lucide-react'

export function getKpiDelta(kpi) {
  const difference = kpi.value - kpi.previousValue
  const change = (difference / Math.abs(kpi.previousValue)) * 100
  const isNeutral = Math.abs(change) < 0.05
  const isGood = !isNeutral && (
    kpi.betterWhen === 'higher' ? difference > 0 : difference < 0
  )

  return {
    Icon: isNeutral ? ArrowRight : difference > 0 ? ArrowUp : ArrowDown,
    tone: isNeutral ? 'neutral' : isGood ? 'good' : 'bad',
    text: `${Math.abs(change).toFixed(1)}% vs ${kpi.previousLabel}`,
  }
}
