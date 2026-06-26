// AnimatedSection (Intersection Observer) — PT. Bintara Football Indonesia
import React, { useRef, useEffect, useState } from 'react'

/**
 * Wraps children in a div that fades in when scrolled into view.
 * @param {Object} props
 * @param {'up'|'left'|'right'|'fade'} props.direction - Animation direction
 * @param {number} props.delay - Animation delay in ms
 * @param {number} props.threshold - IntersectionObserver threshold (0-1)
 * @param {string} props.className
 * @param {React.ReactNode} props.children
 */
const AnimatedSection = ({
  direction = 'up',
  delay = 0,
  threshold = 0.1,
  className = '',
  children,
  as: Tag = 'div',
}) => {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  const revealClass = {
    up: 'reveal',
    left: 'reveal-left',
    right: 'reveal-right',
    fade: 'reveal',
  }

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), delay)
          observer.unobserve(el)
        }
      },
      { threshold }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [delay, threshold])

  return (
    <Tag
      ref={ref}
      className={`${revealClass[direction]} ${visible ? 'visible' : ''} ${className}`}
      style={{ transitionDelay: visible ? `${delay}ms` : '0ms' }}
    >
      {children}
    </Tag>
  )
}

export default AnimatedSection
