// CoachSection — PT. Bintara Football Indonesia
import React, { useState } from 'react'
import { coaches } from '../../data/coaches'
import SectionTitle from '../common/SectionTitle'
import AnimatedSection from '../ui/AnimatedSection'
import ImageWithFallback from '../ui/ImageWithFallback'

const StarIcon = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-yellow-400">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
)

const CoachSection = () => {
  const [selectedCoach, setSelectedCoach] = useState(null)

  return (
    <section
      id="pelatih"
      className="py-24 md:py-32 relative overflow-hidden"
      style={{ background: 'var(--color-gray-900)' }}
    >
      {/* Background decoration */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-5 blur-3xl pointer-events-none"
        style={{ background: 'var(--color-red)' }}
      />

      <div className="section-container">
        {/* Header */}
        <AnimatedSection direction="up">
          <SectionTitle
            label="Tim Pelatih"
            title="Dipandu oleh Pelatih Terbaik"
            subtitle="Pelatih berlisensi resmi PSSI dengan pengalaman bertahun-tahun dalam pembinaan sepak bola usia muda."
            align="center"
          />
        </AnimatedSection>

        {/* Coach Cards Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {coaches.map((coach, i) => (
            <AnimatedSection key={coach.id} direction="up" delay={i * 100}>
              <div
                className="group relative rounded-2xl overflow-hidden border transition-all duration-400 hover:-translate-y-2 cursor-pointer"
                style={{
                  background: 'var(--color-gray-800)',
                  borderColor: 'var(--color-gray-700)',
                }}
                onClick={() => setSelectedCoach(selectedCoach?.id === coach.id ? null : coach)}
              >
                {/* Photo */}
                <div className="relative h-72 overflow-hidden">
                  <ImageWithFallback
                    src={coach.photo}
                    alt={`Foto ${coach.name}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    placeholderIcon="👨‍💼"
                    placeholderText={coach.name}
                  />
                  {/* Gradient overlay */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background: 'linear-gradient(to top, rgba(31,41,55,1) 0%, transparent 50%)',
                    }}
                  />
                  {/* License badge */}
                  <div className="absolute top-4 right-4">
                    <span
                      className="px-3 py-1 rounded-full text-xs font-bold text-white"
                      style={{ background: 'var(--color-red)' }}
                    >
                      {coach.license}
                    </span>
                  </div>
                </div>

                {/* Info */}
                <div className="p-8">
                  <span
                    className="text-xs font-bold uppercase tracking-wider"
                    style={{ color: 'var(--color-red)' }}
                  >
                    {coach.role}
                  </span>
                  <h3
                    className="text-2xl font-black text-white mt-2 mb-3"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {coach.name}
                  </h3>
                  <div className="flex items-center gap-4 text-base text-[var(--color-gray-300)]">
                    <span className="flex items-center gap-1.5">
                      🏆 {coach.experience}
                    </span>
                    <span className="text-[var(--color-gray-700)]">|</span>
                    <span className="flex items-center gap-1.5">
                      ⚽ {coach.specialization}
                    </span>
                  </div>

                  {/* Handles */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {coach.handles.map((h, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 rounded-md text-xs font-semibold"
                        style={{
                          background: 'var(--color-gray-700)',
                          color: 'var(--color-gray-300)',
                        }}
                      >
                        {h}
                      </span>
                    ))}
                  </div>

                  {/* Expand hint */}
                  <div className="mt-6 flex items-center gap-2 text-sm font-semibold transition-colors duration-200"
                    style={{ color: selectedCoach?.id === coach.id ? 'var(--color-gray-400)' : 'var(--color-red)' }}
                  >
                    {selectedCoach?.id === coach.id ? 'Tutup detail' : 'Lihat detail lengkap →'}
                  </div>
                </div>

                {/* Expanded Detail */}
                <div
                  className={`overflow-hidden transition-all duration-400 ${
                    selectedCoach?.id === coach.id ? 'max-h-[600px]' : 'max-h-0'
                  }`}
                >
                  <div
                    className="px-8 pb-8 border-t"
                    style={{ borderColor: 'var(--color-gray-700)' }}
                  >
                    <p className="text-[var(--color-gray-300)] text-base leading-relaxed mt-6 mb-6">
                      {coach.bio}
                    </p>

                    {/* Achievements */}
                    <div className="mb-6">
                      <h4 className="text-white font-bold text-sm mb-3 flex items-center gap-2">
                        <StarIcon /> Prestasi
                      </h4>
                      <ul className="flex flex-col gap-2">
                        {coach.achievements.map((ach, idx) => (
                          <li
                            key={idx}
                            className="text-sm text-[var(--color-gray-300)] flex items-start gap-3"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-red)] flex-shrink-0 mt-1.5" />
                            {ach}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Certifications */}
                    <div className="flex flex-wrap gap-2.5 mt-2">
                      {coach.certifications.map((cert, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1.5 rounded-lg text-xs font-semibold border"
                          style={{
                            borderColor: 'rgba(220,38,38,0.4)',
                            color: '#FCA5A5',
                            background: 'rgba(220,38,38,0.15)',
                          }}
                        >
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Join CTA */}
        <AnimatedSection direction="up" delay={300} className="mt-20 text-center">
          <div
            className="inline-flex items-center gap-4 px-8 py-4 rounded-2xl border text-base text-[var(--color-gray-300)]"
            style={{
              background: 'var(--color-gray-800)',
              borderColor: 'var(--color-gray-700)',
            }}
          >
            <span className="text-xl">💬</span>
            <span>Ingin bergabung dengan tim pelatih kami?</span>
            <a
              href="#kontak"
              onClick={(e) => {
                e.preventDefault()
                document.querySelector('#kontak')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="font-semibold hover:underline transition-colors"
              style={{ color: 'var(--color-red)' }}
            >
              Hubungi kami
            </a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}

export default CoachSection
