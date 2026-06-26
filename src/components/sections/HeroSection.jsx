// HeroSection — PT. Bintara Football Indonesia
import React, { useEffect, useState } from 'react'
import heroImg from '../../assets/images/hero-bg.jpg'
import { SITE } from '../../constants/siteConfig'
import { getWhatsAppUrl } from '../../utils/whatsapp'

const WAIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 flex-shrink-0">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
)

const HeroSection = () => {
  const [loaded, setLoaded] = useState(false)
  const waUrl = getWhatsAppUrl(SITE.whatsappNumber, SITE.whatsappMessage)

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section
      id="home"
      className="relative flex flex-col items-center justify-center overflow-hidden pt-32 pb-16"
      style={{ minHeight: '100vh' }}
      aria-label="Hero section"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="PT. Bintara Football Indonesia - Latihan Tim"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(160deg, rgba(10,10,10,0.88) 0%, rgba(10,10,10,0.55) 55%, rgba(10,10,10,0.80) 100%)',
          }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-48"
          style={{ background: 'linear-gradient(to top, var(--color-black), transparent)' }}
        />
      </div>

      {/* Decorative glow */}
      <div className="absolute top-1/3 right-16 w-80 h-80 rounded-full opacity-8 blur-3xl pointer-events-none"
        style={{ background: 'var(--color-red)' }} />

      {/* Content */}
      <div className="section-container relative z-10 text-center flex flex-col items-center"
        style={{ gap: '2rem' }}
      >


        {/* Main Heading */}
        <h1
          className={`font-black leading-none tracking-tight transition-all duration-700 delay-200 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(3rem, 10vw, 6.5rem)' }}
        >
          <span className="text-white block">Bintara</span>
          <span
            className="block"
            style={{
              background: 'linear-gradient(135deg, var(--color-red), #FF7B7B)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Football
          </span>
          <span className="text-white block" style={{ fontSize: 'clamp(2rem, 7vw, 4.5rem)' }}>
            Indonesia
          </span>
        </h1>

        {/* Tagline */}
        <p
          className={`text-xl md:text-2xl text-[var(--color-gray-300)] max-w-xl leading-relaxed transition-all duration-700 delay-300 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          {SITE.tagline}
        </p>

        {/* CTA Buttons — Besar dan Jelas */}
        <div
          className={`flex flex-col sm:flex-row gap-4 w-full sm:w-auto transition-all duration-700 delay-400 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          {/* Primary CTA — Paling Menonjol */}
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            id="hero-cta-whatsapp"
            className="inline-flex items-center justify-center gap-3 rounded-2xl font-black text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(220,38,38,0.45)] active:scale-95"
            style={{
              background: 'linear-gradient(135deg, var(--color-red), var(--color-red-dark))',
              padding: '1.125rem 2.5rem',
              fontSize: '1.125rem',
            }}
          >
            <WAIcon />
            Daftar Sekarang
          </a>

          {/* Secondary CTA */}
          <a
            href="#tentang"
            id="hero-cta-about"
            onClick={(e) => {
              e.preventDefault()
              document.querySelector('#tentang')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="inline-flex items-center justify-center gap-2 rounded-2xl font-bold text-white transition-all duration-300 hover:bg-white/15 hover:-translate-y-1 active:scale-95"
            style={{
              padding: '1.125rem 2.5rem',
              fontSize: '1.125rem',
              border: '2px solid rgba(255,255,255,0.35)',
            }}
          >
            Lihat Program
            <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
              <path fillRule="evenodd" d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z" clipRule="evenodd" />
            </svg>
          </a>
        </div>

        {/* Stats — More Readable */}
        <div
          className={`grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5 w-full max-w-3xl mt-4 transition-all duration-700 delay-500 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          {SITE.stats.map((stat, i) => (
            <div
              key={i}
              className="flex flex-col items-center gap-2 rounded-2xl border"
              style={{
                padding: '1.25rem 1rem',
                background: 'rgba(255,255,255,0.07)',
                backdropFilter: 'blur(12px)',
                borderColor: 'rgba(255,255,255,0.12)',
              }}
            >
              <span
                className="font-black leading-none"
                style={{
                  fontFamily: 'var(--font-heading)',
                  color: 'var(--color-red)',
                  fontSize: 'clamp(1.75rem, 4vw, 2.25rem)',
                }}
              >
                {stat.value}
              </span>
              <span
                className="text-center font-medium leading-tight"
                style={{ color: 'var(--color-gray-300)', fontSize: '0.8125rem' }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

    </section>
  )
}

export default HeroSection
