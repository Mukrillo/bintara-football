// ProgramSection — PT. Bintara Football Indonesia
import React, { useState } from 'react'
import { programs, methods, info } from '../../data/programs'
import SectionTitle from '../common/SectionTitle'
import AnimatedSection from '../ui/AnimatedSection'

const ClockIcon = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm.75-13a.75.75 0 00-1.5 0v5c0 .414.336.75.75.75h4a.75.75 0 000-1.5h-3.25V5z" clipRule="evenodd" />
  </svg>
)

const CheckIcon = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 flex-shrink-0">
    <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
  </svg>
)

const ProgramSection = () => {
  const [activeProgram, setActiveProgram] = useState('u12')

  const selected = programs.find(p => p.id === activeProgram) || programs[0]

  return (
    <section
      id="program"
      className="py-24 md:py-32"
      style={{ background: 'var(--color-black)' }}
    >
      <div className="section-container">
        {/* Header */}
        <AnimatedSection direction="up">
          <SectionTitle
            label="Program Latihan"
            title="Program untuk Setiap Kelompok Umur"
            subtitle="Kurikulum terstruktur yang dirancang khusus sesuai tahap perkembangan dan kebutuhan setiap kelompok usia."
            align="center"
          />
        </AnimatedSection>

        {/* Age Group Tabs */}
        <AnimatedSection direction="up" delay={150} className="mt-14">
          <div className="flex flex-wrap justify-center gap-3">
            {programs.map((prog) => (
              <button
                key={prog.id}
                id={`program-tab-${prog.id}`}
                onClick={() => setActiveProgram(prog.id)}
                className={`px-6 py-3 rounded-2xl text-base font-bold border transition-all duration-300 ${
                  activeProgram === prog.id
                    ? 'text-white border-transparent shadow-[var(--shadow-red)]'
                    : 'border-white/10 text-[var(--color-gray-400)] hover:text-white hover:border-white/20'
                }`}
                style={
                  activeProgram === prog.id
                    ? { background: 'var(--color-red)' }
                    : { background: 'var(--color-gray-800)' }
                }
              >
                {prog.label}
              </button>
            ))}
          </div>
        </AnimatedSection>

        {/* Program Detail */}
        <div key={selected.id} className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
          {/* Left: Info */}
          <AnimatedSection direction="left">
            <div
              className="p-10 rounded-3xl border h-full flex flex-col gap-8"
              style={{
                background: 'var(--color-gray-900)',
                borderColor: 'var(--color-gray-800)',
              }}
            >
              {/* Header */}
              <div className="flex items-start gap-5">
                <div
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center text-white font-black text-xl bg-gradient-to-br flex-shrink-0 ${selected.color}`}
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {selected.label}
                </div>
                <div>
                  <span className="text-[var(--color-gray-400)] text-base">{selected.ageRange}</span>
                  <h3
                    className="text-3xl font-black text-white mt-1"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {selected.title}
                  </h3>
                </div>
              </div>

              {/* Description */}
              <p className="text-[var(--color-gray-300)] text-lg leading-relaxed">
                {selected.description}
              </p>

              {/* Topics */}
              <div>
                <h4 className="text-white font-bold text-base mb-4 uppercase tracking-wider">
                  Materi Latihan
                </h4>
                <div className="flex flex-wrap gap-3">
                  {selected.topics.map((topic, i) => (
                    <span
                      key={i}
                      className="flex items-center gap-2 px-4 py-2 rounded-xl text-base font-semibold"
                      style={{
                        background: 'var(--color-gray-800)',
                        color: 'var(--color-gray-300)',
                      }}
                    >
                      <CheckIcon />
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Right: Schedule */}
          <AnimatedSection direction="right" delay={100}>
            <div className="flex flex-col gap-6 h-full">
              {/* Schedule Card */}
              <div
                className="p-10 rounded-3xl border flex-1"
                style={{
                  background: 'var(--color-gray-900)',
                  borderColor: 'var(--color-gray-800)',
                }}
              >
                <h4
                  className="text-white font-bold text-xl mb-6 flex items-center gap-2.5"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  <ClockIcon />
                  Jadwal Latihan
                </h4>
                <div className="flex flex-col gap-3">
                  {selected.schedule.map((sched, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-5 rounded-2xl"
                      style={{ background: 'var(--color-gray-800)' }}
                    >
                      <span className="font-semibold text-white text-lg">{sched.day}</span>
                      <span className="text-[var(--color-red)] font-bold text-lg">{sched.time}</span>
                    </div>
                  ))}
                </div>

                {/* Info note */}
                <div
                  className="mt-6 p-5 rounded-2xl border flex gap-4"
                  style={{
                    background: 'rgba(220,38,38,0.05)',
                    borderColor: 'rgba(220,38,38,0.2)',
                  }}
                >
                  <span className="text-xl flex-shrink-0">ℹ️</span>
                  <p className="text-[var(--color-gray-300)] text-sm leading-relaxed">{info}</p>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Methods */}
        <AnimatedSection direction="up" delay={200} className="mt-20">
          <h3
            className="text-white text-3xl font-black text-center mb-10"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Metode Pembinaan
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {methods.map((method, i) => (
              <AnimatedSection key={i} direction="up" delay={i * 80}>
                <div
                  className="p-8 rounded-3xl border group hover:-translate-y-1 transition-all duration-300 hover:border-[var(--color-red)]/40 h-full"
                  style={{
                    background: 'var(--color-gray-900)',
                    borderColor: 'var(--color-gray-800)',
                  }}
                >
                  <span className="text-4xl block mb-4">{method.icon}</span>
                  <h4
                    className="font-bold text-white text-lg mb-3 group-hover:text-[var(--color-red)] transition-colors"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {method.title}
                  </h4>
                  <p className="text-[var(--color-gray-400)] text-base leading-relaxed">
                    {method.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}

export default ProgramSection
