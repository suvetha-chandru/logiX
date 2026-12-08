import { Link } from 'react-router-dom'
import IndustryChips from './IndustryChips.jsx'
import Section from '../ui/Section.jsx'

function WhatWeMove() {
  return (
    <Section
      id="what-we-move"
      eyebrow="What we move"
      title="Built for the freight that keeps business moving"
      subtitle="Reliable delivery for the industries that power everyday commerce."
    >
      <IndustryChips />
      <Link to="/services">See all services</Link>
    </Section>
  )
}

export default WhatWeMove
