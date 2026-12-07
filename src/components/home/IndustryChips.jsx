import {
  CarFront,
  Factory,
  Package,
  Pill,
  ShoppingCart,
  Store,
} from 'lucide-react'
import industries from '../../data/industries.js'

const industryIcons = {
  ShoppingCart,
  Pill,
  CarFront,
  Package,
  Store,
  Factory,
}

function IndustryChips() {
  return (
    <div className="industry-row">
      <h3 className="industry-heading">Industries we serve</h3>
      <ul className="industry-chips">
        {industries.map((industry) => {
          const Icon = industryIcons[industry.icon]

          return (
            <li className="industry-chip" key={industry.id}>
              <Icon size={16} aria-hidden="true" />
              <span>{industry.name}</span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default IndustryChips
