// App.jsx — PT. Bintara Football Indonesia
import React from 'react'

// Layouts
import Navbar from './layouts/Navbar'
import Footer from './layouts/Footer'

// Sections
import HeroSection from './components/sections/HeroSection'
import AboutSection from './components/sections/AboutSection'
import ProgramSection from './components/sections/ProgramSection'
import CoachSection from './components/sections/CoachSection'
import AchievementSection from './components/sections/AchievementSection'
import GallerySection from './components/sections/GallerySection'
import TestimonialSection from './components/sections/TestimonialSection'
import ContactSection from './components/sections/ContactSection'

// Common
import WhatsAppButton from './components/common/WhatsAppButton'

// Hooks
import useScrollSpy from './hooks/useScrollSpy'

const SECTION_IDS = [
  'home',
  'tentang',
  'program',
  'pelatih',
  'kejuaraan',
  'galeri',
  'testimoni',
  'kontak',
]

function App() {
  const activeSection = useScrollSpy(SECTION_IDS)

  return (
    <>
      {/* Sticky Navbar */}
      <Navbar activeSection={activeSection} />

      {/* Main Content */}
      <main>
        <HeroSection />
        <AboutSection />
        <ProgramSection />
        <CoachSection />
        <AchievementSection />
        <GallerySection />
        <TestimonialSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp Button */}
      <WhatsAppButton />
    </>
  )
}

export default App
