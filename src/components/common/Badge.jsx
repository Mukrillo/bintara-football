// Badge Component — PT. Bintara Football Indonesia
import React from 'react'

/**
 * @param {Object} props
 * @param {'red'|'dark'|'outline'|'gold'|'silver'|'bronze'} props.variant
 * @param {'sm'|'md'} props.size
 * @param {React.ReactNode} props.children
 * @param {string} props.className
 */
const Badge = ({
  variant = 'red',
  size = 'md',
  children,
  className = '',
}) => {
  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
  }

  const variants = {
    red: 'bg-[var(--color-red)] text-white',
    dark: 'bg-[var(--color-gray-800)] text-[var(--color-gray-200)]',
    outline: 'border border-[var(--color-red)] text-[var(--color-red)] bg-transparent',
    gold: 'bg-yellow-500 text-yellow-900',
    silver: 'bg-gray-400 text-gray-900',
    bronze: 'bg-orange-700 text-orange-100',
    glass: 'bg-white/10 text-white border border-white/20 backdrop-blur-sm',
  }

  return (
    <span
      className={`inline-flex items-center font-semibold rounded-full ${sizes[size]} ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  )
}

export default Badge
