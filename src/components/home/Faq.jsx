import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import faqs from '../../data/faqs.js'
import Reveal from '../ui/Reveal.jsx'
import Section from '../ui/Section.jsx'

function Faq() {
  const [openId, setOpenId] = useState(faqs[0].id)
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  }

  return (
    <Section
      id="faq"
      tone="light"
      className="faq-section"
      eyebrow="FAQ"
      title="Shipping questions, answered"
      subtitle="Plain-English guidance for planning, dispatching, and closing out your next consignment."
    >
      <div className="faq-list">
        {faqs.map((faq, index) => {
          const isOpen = openId === faq.id
          const answerId = `${faq.id}-answer`
          const questionId = `${faq.id}-question`
          return (
            <Reveal key={faq.id} delay={index * 0.04} className="faq-item-reveal">
              <article className={`faq-item${isOpen ? ' is-open' : ''}`}>
                <h3>
                  <button
                    className="faq-question"
                    id={questionId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown size={20} aria-hidden="true" />
                  </button>
                </h3>
                <div className="faq-answer-grid" id={answerId} role="region" aria-labelledby={questionId}>
                  <div className="faq-answer-inner">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          )
        })}
      </div>
      <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
    </Section>
  )
}

export default Faq
