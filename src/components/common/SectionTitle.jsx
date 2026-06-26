// SectionTitle Component — PT. Bintara Football Indonesia
import React from 'react'

/**
 * @param {Object} props
 * @param {string} props.label - Small label above the title (e.g. "TENTANG KAMI")
 * @param {string} props.title - Main section title
 * @param {string} props.subtitle - Optional subtitle/description
 * @param {'left'|'center'} props.align - Text alignment
 * @param {'dark'|'light'} props.theme - Color theme context
 * @param {string} props.className
 */
const SectionTitle = ({
  label,
  title,
  subtitle,
  align = 'center',
  theme = 'dark',
  className = '',
}) => {
  const alignClass = align === 'center' ? 'text-center items-center' : 'text-left items-start'
  const titleColor = theme === 'dark' ? 'text-white' : 'text-[var(--color-gray-900)]'
  const subtitleColor = theme === 'dark' ? 'text-[var(--color-gray-400)]' : 'text-[var(--color-gray-600)]'

  return (
    <div className={`flex flex-col gap-4 ${alignClass} ${className}`}>
      {label && (
        <div className="flex items-center gap-2">
          {align !== 'center' && <div className="red-accent-line" />}
          <span
            className="text-sm font-bold tracking-[0.2em] uppercase text-[var(--color-red)]"
          >
            {label}
          </span>
          {align === 'center' && <div className="red-accent-line" />}
        </div>
      )}
      <h2
        className={`text-4xl md:text-5xl lg:text-6xl font-black leading-tight font-heading ${titleColor}`}
        style={{ fontFamily: 'var(--font-heading)' }}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`text-lg md:text-xl max-w-3xl leading-relaxed ${subtitleColor}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}

export default SectionTitle
