// TestimonialSection — PT. Bintara Football Indonesia
import React, { useState, useEffect, useCallback } from 'react'
import { testimonials } from '../../data/testimonials'
import SectionTitle from '../common/SectionTitle'
import AnimatedSection from '../ui/AnimatedSection'
import ImageWithFallback from '../ui/ImageWithFallback'

const QuoteIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 opacity-30">
    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
  </svg>
)

const StarIcon = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
)

const TestimonialSection = () => {
  const [current, setCurrent] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % testimonials.length)
  }, [])

  const prev = () => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  useEffect(() => {
    if (!isAutoPlaying) return
    const timer = setInterval(next, 5000)
    return () => clearInterval(timer)
  }, [isAutoPlaying, next])

  const testi = testimonials[current]

  return (
    <section
      id="testimoni"
      className="py-24 md:py-32 relative overflow-hidden"
      style={{ background: 'var(--color-black)' }}
    >
      {/* BG decoration */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(220,38,38,0.05) 0%, transparent 70%)',
        }}
      />

      <div className="section-container relative z-10">
        {/* Header */}
        <AnimatedSection direction="up">
          <SectionTitle
            label="Testimoni"
            title="Kata Mereka tentang Kami"
            subtitle="Kepercayaan orang tua dan kebanggaan siswa adalah motivasi terbesar kami untuk terus berkembang."
            align="center"
          />
        </AnimatedSection>

        {/* Main Testimonial Slider */}
        <AnimatedSection direction="up" delay={150} className="mt-16">
          <div
            className="max-w-4xl mx-auto p-10 md:p-16 rounded-3xl border relative"
            style={{
              background: 'var(--color-gray-900)',
              borderColor: 'var(--color-gray-800)',
            }}
          >
            {/* Quote Icon */}
            <div style={{ color: 'var(--color-red)' }}>
              <QuoteIcon />
            </div>

            {/* Quote Text */}
            <blockquote className="text-2xl md:text-3xl text-white font-medium leading-relaxed mt-6 mb-10"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              "{testi.quote}"
            </blockquote>

            {/* Author */}
            <div className="flex items-center gap-5 pt-8 border-t"
              style={{ borderColor: 'var(--color-gray-800)' }}
            >
              <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0 border-2"
                style={{ borderColor: 'var(--color-red)' }}
              >
                <ImageWithFallback
                  src={testi.photo}
                  alt={testi.name}
                  className="w-full h-full object-cover"
                  placeholderIcon="👤"
                />
              </div>
              <div>
                <p className="font-black text-lg text-white">{testi.name}</p>
                <p className="text-base text-[var(--color-gray-400)] mt-0.5">{testi.role}</p>
                <div className="flex items-center gap-1.5 mt-2">
                  {Array.from({ length: testi.stars }).map((_, i) => (
                    <span key={i} style={{ color: '#F59E0B' }}>
                      <StarIcon />
                    </span>
                  ))}
                    <span className="text-sm text-[var(--color-gray-500)] ml-1.5 font-medium">
                      ({testi.ageGroup})
                    </span>
                  </div>
                </div>
              </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8">
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => { setCurrent(i); setIsAutoPlaying(false) }}
                    aria-label={`Testimoni ${i + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === current ? 'w-8' : 'w-2 opacity-40 hover:opacity-70'
                    }`}
                    style={{ background: 'var(--color-red)' }}
                  />
                ))}
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => { prev(); setIsAutoPlaying(false) }}
                  aria-label="Testimoni sebelumnya"
                  className="w-11 h-11 rounded-full border flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                  style={{ borderColor: 'var(--color-gray-700)' }}
                >
                  ←
                </button>
                <button
                  onClick={() => { next(); setIsAutoPlaying(false) }}
                  aria-label="Testimoni berikutnya"
                  className="w-11 h-11 rounded-full border flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                  style={{ borderColor: 'var(--color-gray-700)' }}
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Mini cards */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-4xl mx-auto">
          {testimonials.slice(0, 3).map((t, i) => (
            <AnimatedSection key={t.id} direction="up" delay={i * 80}>
              <button
                onClick={() => { setCurrent(i); setIsAutoPlaying(false) }}
                id={`testimonial-card-${t.id}`}
                className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 ${
                  i === current
                    ? 'border-[var(--color-red)]/50'
                    : 'border-white/5 hover:border-white/15'
                }`}
                style={{
                  background: i === current
                    ? 'rgba(220,38,38,0.08)'
                    : 'var(--color-gray-900)',
                }}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                    <ImageWithFallback
                      src={t.photo}
                      alt={t.name}
                      className="w-full h-full object-cover"
                      placeholderIcon="👤"
                    />
                  </div>
                  <div>
                    <p className="text-white font-bold text-base">{t.name}</p>
                    <p className="text-[var(--color-gray-400)] text-sm">{t.role}</p>
                  </div>
                </div>
              </button>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TestimonialSection
