import { ArrowRight } from 'lucide-react'

function Button({
  children,
  variant = 'primary',
  href,
  icon,
  className = '',
  ...props
}) {
  const classes = ['btn', `btn-${variant}`, className].filter(Boolean).join(' ')
  const content = (
    <>
      <span>{children}</span>
      {icon || (variant === 'primary' ? <ArrowRight size={17} aria-hidden="true" /> : null)}
    </>
  )

  if (href) {
    return (
      <a className={classes} href={href} {...props}>
        {content}
      </a>
    )
  }

  return (
    <button className={classes} type="button" {...props}>
      {content}
    </button>
  )
}

export default Button
