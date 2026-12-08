import Services from '../components/home/Services.jsx'
import Partner from '../components/home/Partner.jsx'
import Faq from '../components/home/Faq.jsx'
import usePageMeta from '../hooks/usePageMeta.js'

function ServicesPage() {
  usePageMeta('Services | Ryno', 'Explore Ryno freight services, partnership options and answers to common logistics questions.')

  return (
    <>
      <Services />
      <Partner />
      <Faq />
    </>
  )
}

export default ServicesPage
