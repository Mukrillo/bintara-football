// AboutSection — PT. Bintara Football Indonesia
import React, { useState } from 'react'
import { history, vision, mission, values } from '../../data/about'
import SectionTitle from '../common/SectionTitle'
import AnimatedSection from '../ui/AnimatedSection'

const AboutSection = () => {
  const [activeTab, setActiveTab] = useState('sejarah')

  const tabs = [
    { id: 'sejarah', label: 'Sejarah' },
    { id: 'visi-misi', label: 'Visi & Misi' },
    { id: 'nilai', label: 'Nilai Kami' },
  ]

  return (
    <section
      id="tentang"
      className="py-24 md:py-32"
      style={{ background: 'var(--color-gray-900)' }}
    >
      <div className="section-container">
        {/* Section Header */}
        <AnimatedSection direction="up">
          <SectionTitle
            label="Tentang Kami"
            title="Mengenal PT. Bintara Football Indonesia"
            subtitle="Lebih dari sekadar sekolah bola — kami adalah komunitas yang membangun karakter, prestasi, dan masa depan."
            align="center"
          />
        </AnimatedSection>

        {/* Tabs */}
        <AnimatedSection direction="up" delay={150} className="mt-14">
          <div className="flex flex-wrap justify-center gap-2 p-1.5 rounded-2xl"
            style={{ background: 'var(--color-gray-800)' }}
          >
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                id={`about-tab-${tab.id}`}
                className={`px-8 py-4 rounded-xl text-base font-bold transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'text-white shadow-md'
                    : 'text-[var(--color-gray-400)] hover:text-white'
                }`}
                style={activeTab === tab.id ? { background: 'var(--color-red)' } : {}}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </AnimatedSection>

        {/* Tab Content */}
        <div className="mt-12">
          {/* Sejarah Tab */}
          {activeTab === 'sejarah' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
              {/* Text */}
              <AnimatedSection direction="left">
                <div className="flex flex-col gap-8">
                  {history.paragraphs.map((p, i) => (
                    <p key={i} className="text-[var(--color-gray-300)] leading-loose text-lg">
                      {p}
                    </p>
                  ))}
                </div>
              </AnimatedSection>

              {/* Timeline */}
              <AnimatedSection direction="right" delay={100}>
                <div className="relative flex flex-col">
                  {/* Vertical line */}
                  <div
                    className="absolute left-[19px] top-5 bottom-5 w-px"
                    style={{ background: 'var(--color-gray-700)' }}
                  />
                  {history.milestones.map((item, i) => (
                    <div key={i} className="flex gap-6 pb-8 relative">
                      {/* Dot */}
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 relative z-10"
                        style={{ background: 'var(--color-red)' }}
                      >
                        {item.year.slice(2)}
                      </div>
                      {/* Content */}
                      <div className="flex flex-col gap-1.5 pt-1">
                        <span
                          className="text-sm font-bold tracking-wide"
                          style={{ color: 'var(--color-red)' }}
                        >
                          {item.year}
                        </span>
                        <p className="text-[var(--color-gray-300)] text-base leading-relaxed">
                          {item.event}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </AnimatedSection>
            </div>
          )}

          {/* Visi Misi Tab */}
          {activeTab === 'visi-misi' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {/* Visi */}
              <AnimatedSection direction="left">
                <div
                  className="p-10 md:p-12 rounded-3xl h-full border"
                  style={{
                    background: 'linear-gradient(135deg, rgba(220,38,38,0.1), rgba(220,38,38,0.05))',
                    borderColor: 'rgba(220,38,38,0.2)',
                  }}
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-white text-2xl flex-shrink-0"
                      style={{ background: 'var(--color-red)' }}
                    >
                      🎯
                    </div>
                    <h3
                      className="text-2xl font-black text-white"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {vision.title}
                    </h3>
                  </div>
                  <p className="text-[var(--color-gray-200)] leading-loose text-lg">
                    {vision.content}
                  </p>
                </div>
              </AnimatedSection>

              {/* Misi */}
              <AnimatedSection direction="right" delay={100}>
                <div
                  className="p-10 md:p-12 rounded-3xl h-full border"
                  style={{
                    background: 'var(--color-gray-800)',
                    borderColor: 'var(--color-gray-700)',
                  }}
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                      style={{ background: 'var(--color-gray-700)' }}
                    >
                      🚀
                    </div>
                    <h3
                      className="text-2xl font-black text-white"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {mission.title}
                    </h3>
                  </div>
                  <ul className="flex flex-col gap-4">
                    {mission.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-4">
                        <span
                          className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold text-white"
                          style={{ background: 'var(--color-red)' }}
                        >
                          {i + 1}
                        </span>
                        <p className="text-[var(--color-gray-200)] text-base leading-relaxed">
                          {item}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedSection>
            </div>
          )}

          {/* Nilai Tab */}
          {activeTab === 'nilai' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {values.map((value, i) => (
                <AnimatedSection key={i} direction="up" delay={i * 80}>
                  <div
                    className="p-10 rounded-3xl border group transition-all duration-300 hover:-translate-y-2 hover:border-[var(--color-red)]/40 h-full"
                    style={{
                      background: 'var(--color-gray-800)',
                      borderColor: 'var(--color-gray-700)',
                    }}
                  >
                    <span className="text-4xl mb-5 block">{value.icon}</span>
                    <h3
                      className="text-white font-black text-xl mb-3 group-hover:text-[var(--color-red)] transition-colors duration-200"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {value.title}
                    </h3>
                    <p className="text-[var(--color-gray-400)] leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default AboutSection
