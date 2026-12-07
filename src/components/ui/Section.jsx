function Section({
  id,
  tone = 'light',
  eyebrow,
  title,
  subtitle,
  headingLevel = 'h2',
  children,
  sectionRef,
  className = '',
}) {
  const Heading = headingLevel === 'h1' ? 'h1' : 'h2'

  return (
    <section
      ref={sectionRef}
      className={`section section-${tone}${className ? ` ${className}` : ''}`}
      id={id}
      aria-labelledby={`${id}-title`}
    >
      <div className="container section-inner">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <Heading className="section-title" id={`${id}-title`}>
          {title}
        </Heading>
        {subtitle && <p className="section-subtitle">{subtitle}</p>}
        {children}
      </div>
    </section>
  )
}

export default Section
