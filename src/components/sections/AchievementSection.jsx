// AchievementSection — PT. Bintara Football Indonesia
import React from 'react'
import { achievements, achievementStats } from '../../data/achievements'
import SectionTitle from '../common/SectionTitle'
import AnimatedSection from '../ui/AnimatedSection'
import ImageWithFallback from '../ui/ImageWithFallback'

const positionVariant = (pos) => {
  if (pos.includes('Juara 1')) return { bg: '#F59E0B', text: '#78350F' }
  if (pos.includes('Juara 2')) return { bg: '#9CA3AF', text: '#111827' }
  if (pos.includes('Juara 3')) return { bg: '#B45309', text: '#FEF3C7' }
  return { bg: '#DC2626', text: '#fff' }
}

const AchievementSection = () => {
  return (
    <section
      id="kejuaraan"
      className="py-24 md:py-32"
      style={{ background: 'var(--color-black)' }}
    >
      <div className="section-container">
        {/* Header */}
        <AnimatedSection direction="up">
          <SectionTitle
            label="Kejuaraan"
            title="Jejak Prestasi Kami"
            subtitle="Buah dari kerja keras siswa dan pelatih yang terus berjuang membawa nama Bintara Football ke panggung yang lebih tinggi."
            align="center"
          />
        </AnimatedSection>

        {/* Stats Row */}
        <AnimatedSection direction="up" delay={150} className="mt-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {achievementStats.map((stat, i) => (
              <div
                key={i}
                className="p-8 rounded-2xl text-center border"
                style={{
                  background: 'var(--color-gray-900)',
                  borderColor: 'var(--color-gray-800)',
                }}
              >
                <div
                  className="text-4xl font-black mb-1"
                  style={{
                    color: 'var(--color-red)',
                    fontFamily: 'var(--font-heading)',
                  }}
                >
                  {stat.value}
                </div>
                <div className="text-sm text-[var(--color-gray-400)] font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Achievements Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {achievements.map((ach, i) => {
            const posStyle = positionVariant(ach.position)
            return (
              <AnimatedSection key={ach.id} direction="up" delay={i * 80}>
                <div
                  className="group rounded-2xl overflow-hidden border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-black/30 h-full flex flex-col"
                  style={{
                    background: 'var(--color-gray-900)',
                    borderColor: 'var(--color-gray-800)',
                  }}
                >
                  {/* Image */}
                  <div className="relative h-52 overflow-hidden">
                    <ImageWithFallback
                      src={ach.photo}
                      alt={ach.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      placeholderIcon="🏆"
                    />
                    {/* Overlay */}
                    <div
                      className="absolute inset-0"
                      style={{
                        background: 'linear-gradient(to top, rgba(17,24,39,0.9) 0%, transparent 60%)',
                      }}
                    />
                    {/* Badges */}
                    <div className="absolute top-4 left-4 flex gap-2 flex-wrap">
                      <span
                        className="px-3 py-1 rounded-full text-xs font-bold"
                        style={{ background: 'rgba(0,0,0,0.7)', color: '#E5E7EB' }}
                      >
                        {ach.category}
                      </span>
                    </div>
                    <div className="absolute top-4 right-4">
                      <span
                        className="px-3 py-1 rounded-full text-xs font-bold"
                        style={{ background: posStyle.bg, color: posStyle.text }}
                      >
                        {ach.positionBadge} {ach.position}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8 flex flex-col gap-4 flex-1">
                    <div className="flex items-center gap-3">
                      <span
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold"
                        style={{
                          background: 'var(--color-gray-800)',
                          color: 'var(--color-gray-400)',
                        }}
                      >
                        {ach.ageGroup}
                      </span>
                      <span
                        className="px-2 py-1 rounded-md text-xs font-semibold"
                        style={{
                          background: 'var(--color-gray-800)',
                          color: 'var(--color-gray-400)',
                        }}
                      >
                        📅 {ach.year}
                      </span>
                      <span
                        className="px-2 py-1 rounded-md text-xs font-semibold"
                        style={{
                          background: 'var(--color-gray-800)',
                          color: 'var(--color-gray-400)',
                        }}
                      >
                        📍 {ach.location}
                      </span>
                    </div>
                    <h3
                      className="font-black text-white text-xl leading-snug mt-1"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {ach.title}
                    </h3>
                    <p className="text-[var(--color-gray-300)] text-base leading-relaxed flex-1 mt-2">
                      {ach.description}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default AchievementSection
