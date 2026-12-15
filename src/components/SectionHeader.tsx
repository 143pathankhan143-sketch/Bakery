interface SectionHeaderProps {
  kicker: string
  title: string
  subtitle?: string
  align?: 'center' | 'left'
  className?: string
  /** id for the <h2> so the section's aria-labelledby can reference it. */
  titleId?: string
}

/** Kicker + title + subtitle block used across sections. */
export default function SectionHeader({
  kicker,
  title,
  subtitle,
  align = 'center',
  className = '',
  titleId,
}: SectionHeaderProps) {
  const centered = align === 'center'
  return (
    <header
      className={`${centered ? 'text-center' : 'text-left'} max-w-3xl ${centered ? 'mx-auto' : ''} ${className}`.trim()}
    >
      <p className={`kicker ${centered ? 'kicker--center' : ''} inline-flex ${centered ? 'justify-center' : ''}`}>
        {kicker}
      </p>
      <h2 id={titleId} className="display text-3xl sm:text-4xl lg:text-5xl mt-4">
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-muted-brown text-base sm:text-lg leading-relaxed ${centered ? 'max-w-2xl mx-auto' : ''}`}
        >
          {subtitle}
        </p>
      )}
    </header>
  )
}
