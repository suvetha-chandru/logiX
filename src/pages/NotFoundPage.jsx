import Button from '../components/ui/Button.jsx'
import Section from '../components/ui/Section.jsx'
import usePageMeta from '../hooks/usePageMeta.js'

function NotFoundPage() {
  usePageMeta('Page not found | Ryno', 'The Ryno page you requested could not be found.')

  return (
    <Section
      id="not-found"
      eyebrow="404"
      title="That page could not be found"
      subtitle="The link may be out of date, but your shipment does not have to be."
    >
      <Button href="/">Back home</Button>
    </Section>
  )
}

export default NotFoundPage
