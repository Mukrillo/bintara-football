// useScrollSpy — detect active section based on scroll position
import { useState, useEffect } from 'react'

/**
 * Returns the ID of the section currently in view.
 * @param {string[]} sectionIds - Array of section IDs to track
 * @param {number} offset - Pixel offset from top (e.g. navbar height)
 */
const useScrollSpy = (sectionIds, offset = 80) => {
  const [activeSection, setActiveSection] = useState(sectionIds[0])

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + offset + 10

      let current = sectionIds[0]
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= scrollPos) {
          current = id
        }
      }
      setActiveSection(current)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll() // run once on mount
    return () => window.removeEventListener('scroll', handleScroll)
  }, [sectionIds, offset])

  return activeSection
}

export default useScrollSpy
