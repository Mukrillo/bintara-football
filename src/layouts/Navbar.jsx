// Navbar — PT. Bintara Football Indonesia
import React, { useState, useEffect } from 'react'
import { NAV_LINKS, SITE } from '../constants/siteConfig'
import { getWhatsAppUrl } from '../utils/whatsapp'

const Navbar = ({ activeSection }) => {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const handleNavClick = (href) => {
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const waUrl = getWhatsAppUrl(SITE.whatsappNumber, SITE.whatsappMessage)

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || menuOpen
          ? 'bg-[var(--color-black)]/95 backdrop-blur-md shadow-lg shadow-black/30 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="section-container flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          onClick={() => handleNavClick('#home')}
          className="flex items-center gap-3 group"
          aria-label={SITE.name}
        >
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-black text-lg font-heading transition-transform duration-300 group-hover:scale-110"
            style={{
              background: 'linear-gradient(135deg, var(--color-red), var(--color-red-dark))',
              fontFamily: 'var(--font-heading)',
            }}
          >
            BFI
          </div>
          <div className="hidden sm:flex flex-col">
            <span
              className="font-black text-white text-lg leading-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Bintara Football
            </span>
            <span className="text-[var(--color-gray-400)] text-xs font-medium">
              Indonesia
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden xl:flex items-center gap-0.5" aria-label="Navigasi utama">
          {NAV_LINKS.map((link) => {
            const sectionId = link.href.replace('#', '')
            const isActive = activeSection === sectionId
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick(link.href)
                }}
                className={`px-3 py-2 rounded-xl text-sm font-bold transition-all duration-200 relative whitespace-nowrap ${
                  isActive
                    ? 'text-[var(--color-red)]'
                    : 'text-[var(--color-gray-400)] hover:text-white hover:bg-white/10'
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    className="absolute bottom-1 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full"
                    style={{ background: 'var(--color-red)' }}
                  />
                )}
              </a>
            )
          })}
        </nav>

        {/* CTA Button Desktop */}
        <div className="hidden xl:flex items-center gap-3">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2.5 rounded-xl font-bold text-sm text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow-red)] active:scale-95 whitespace-nowrap"
            style={{ background: 'var(--color-red)' }}
          >
            Daftar Sekarang
          </a>
        </div>

        {/* Hamburger Button Mobile */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={menuOpen}
          className="xl:hidden w-12 h-12 flex flex-col items-center justify-center gap-2 rounded-2xl hover:bg-white/10 transition-colors duration-200"
          id="hamburger-button"
        >
          <span
            className={`block w-6 h-0.5 bg-white rounded-full transition-all duration-300 ${
              menuOpen ? 'rotate-45 translate-y-2.5' : ''
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-white rounded-full transition-all duration-300 ${
              menuOpen ? 'opacity-0 scale-x-0' : ''
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-white rounded-full transition-all duration-300 ${
              menuOpen ? '-rotate-45 -translate-y-2.5' : ''
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`xl:hidden overflow-hidden transition-all duration-400 ${
          menuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav
          className="section-container flex flex-col py-4 gap-1 border-t border-white/10 mt-3"
          aria-label="Navigasi mobile"
        >
          {NAV_LINKS.map((link) => {
            const sectionId = link.href.replace('#', '')
            const isActive = activeSection === sectionId
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick(link.href)
                }}
                className={`px-6 py-4 rounded-2xl text-lg font-bold transition-all duration-200 ${
                  isActive
                    ? 'bg-[var(--color-red)]/10 text-[var(--color-red)]'
                    : 'text-[var(--color-gray-300)] hover:text-white hover:bg-white/10'
                }`}
              >
                {link.label}
              </a>
            )
          })}
          <div className="mt-4 pt-4 border-t border-white/10">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-full py-5 rounded-2xl font-black text-lg text-white"
              style={{ background: 'var(--color-red)' }}
            >
              Daftar Sekarang via WhatsApp
            </a>
          </div>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
