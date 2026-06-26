// Button Component — PT. Bintara Football Indonesia
import React from 'react'

/**
 * @param {Object} props
 * @param {'primary'|'outline'|'ghost'|'white'} props.variant
 * @param {'sm'|'md'|'lg'} props.size
 * @param {React.ReactNode} props.children
 * @param {string} props.className
 * @param {Function} props.onClick
 * @param {string} props.href
 * @param {string} props.target
 * @param {string} props.type
 * @param {boolean} props.disabled
 */
const Button = ({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  onClick,
  href,
  target,
  type = 'button',
  disabled = false,
  ...rest
}) => {
  const baseStyles = `
    inline-flex items-center justify-center gap-2 font-semibold rounded-lg
    transition-all duration-300 cursor-pointer select-none
    focus-visible:outline-2 focus-visible:outline-offset-3
    disabled:opacity-50 disabled:cursor-not-allowed
  `

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  const variants = {
    primary: `
      bg-[var(--color-red)] text-white
      hover:bg-[var(--color-red-dark)] hover:shadow-[var(--shadow-red)]
      hover:-translate-y-0.5 active:translate-y-0
    `,
    outline: `
      border-2 border-[var(--color-red)] text-[var(--color-red)] bg-transparent
      hover:bg-[var(--color-red)] hover:text-white
      hover:-translate-y-0.5 active:translate-y-0
    `,
    ghost: `
      bg-transparent text-white border border-white/30
      hover:bg-white/10 hover:border-white/60
      hover:-translate-y-0.5 active:translate-y-0
    `,
    white: `
      bg-white text-[var(--color-red)] font-bold
      hover:bg-[var(--color-gray-100)] hover:shadow-lg
      hover:-translate-y-0.5 active:translate-y-0
    `,
  }

  const classes = `${baseStyles} ${sizes[size]} ${variants[variant]} ${className}`

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={target === '_blank' ? 'noopener noreferrer' : undefined}
        className={classes}
        {...rest}
      >
        {children}
      </a>
    )
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      {...rest}
    >
      {children}
    </button>
  )
}

export default Button
