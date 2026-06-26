// GallerySection — PT. Bintara Football Indonesia
import React, { useState } from 'react'
import { galleryCategories, galleryItems } from '../../data/gallery'
import SectionTitle from '../common/SectionTitle'
import AnimatedSection from '../ui/AnimatedSection'
import ImageWithFallback from '../ui/ImageWithFallback'

const CloseIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
)

const ChevronLeft = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} className="w-7 h-7">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
  </svg>
)

const ChevronRight = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} className="w-7 h-7">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
  </svg>
)

const GallerySection = () => {
  const [activeCategory, setActiveCategory] = useState('all')
  const [lightbox, setLightbox] = useState(null) // { index, items }

  const filtered =
    activeCategory === 'all'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory)

  const openLightbox = (index) => {
    setLightbox({ index, items: filtered })
  }

  const closeLightbox = () => setLightbox(null)

  const prevPhoto = () => {
    setLightbox((prev) => ({
      ...prev,
      index: (prev.index - 1 + prev.items.length) % prev.items.length,
    }))
  }

  const nextPhoto = () => {
    setLightbox((prev) => ({
      ...prev,
      index: (prev.index + 1) % prev.items.length,
    }))
  }

  // Keyboard navigation
  React.useEffect(() => {
    if (!lightbox) return
    const handleKey = (e) => {
      if (e.key === 'ArrowLeft') prevPhoto()
      if (e.key === 'ArrowRight') nextPhoto()
      if (e.key === 'Escape') closeLightbox()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [lightbox])

  const currentItem = lightbox ? lightbox.items[lightbox.index] : null

  return (
    <section
      id="galeri"
      className="py-24 md:py-32"
      style={{ background: 'var(--color-gray-900)' }}
    >
      <div className="section-container">
        {/* Header */}
        <AnimatedSection direction="up">
          <SectionTitle
            label="Galeri"
            title="Momen yang Menginspirasi"
            subtitle="Dokumentasi perjalanan, latihan, pertandingan, dan kegiatan komunitas SSB Bintara Football Indonesia."
            align="center"
          />
        </AnimatedSection>

        {/* Category Filter */}
        <AnimatedSection direction="up" delay={150} className="mt-14">
          <div className="flex flex-wrap justify-center gap-3">
            {galleryCategories.map((cat) => (
              <button
                key={cat.id}
                id={`gallery-filter-${cat.id}`}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-6 py-3 rounded-full text-sm md:text-base font-semibold border transition-all duration-300 ${
                  activeCategory === cat.id
                    ? 'text-white border-transparent'
                    : 'border-white/10 text-[var(--color-gray-400)] hover:text-white hover:border-white/20'
                }`}
                style={
                  activeCategory === cat.id
                    ? { background: 'var(--color-red)' }
                    : { background: 'var(--color-gray-800)' }
                }
              >
                {cat.label}
              </button>
            ))}
          </div>
        </AnimatedSection>

        {/* Grid */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((item, i) => (
            <AnimatedSection key={`${activeCategory}-${item.id}`} direction="up" delay={i * 40}>
              <button
                id={`gallery-item-${item.id}`}
                onClick={() => openLightbox(i)}
                className="group relative w-full aspect-square rounded-xl overflow-hidden focus-visible:outline-2 focus-visible:outline-[var(--color-red)]"
                aria-label={`Lihat foto: ${item.title}`}
              >
                <ImageWithFallback
                  src={item.photo}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  placeholderIcon="📷"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-300 flex items-end p-4">
                  <p className="text-white text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-left leading-snug">
                    {item.title}
                  </p>
                </div>
                {/* Category badge */}
                <div className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span
                    className="px-2 py-0.5 rounded-full text-xs font-semibold text-white"
                    style={{ background: 'var(--color-red)' }}
                  >
                    {galleryCategories.find((c) => c.id === item.category)?.label}
                  </span>
                </div>
              </button>
            </AnimatedSection>
          ))}
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="text-center py-16 text-[var(--color-gray-500)]">
            Belum ada foto di kategori ini.
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {lightbox && currentItem && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.92)', backdropFilter: 'blur(8px)' }}
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label={currentItem.title}
        >
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 md:top-6 md:right-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            aria-label="Tutup galeri"
          >
            <CloseIcon />
          </button>

          {/* Prev / Next */}
          <button
            onClick={(e) => { e.stopPropagation(); prevPhoto() }}
            className="absolute left-4 md:left-8 w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            aria-label="Foto sebelumnya"
          >
            <ChevronLeft />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); nextPhoto() }}
            className="absolute right-4 md:right-8 w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            aria-label="Foto berikutnya"
          >
            <ChevronRight />
          </button>

          {/* Image */}
          <div
            className="relative max-w-4xl w-full max-h-[85vh] flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <ImageWithFallback
              src={currentItem.photo}
              alt={currentItem.title}
              className="w-full max-h-[70vh] object-contain rounded-xl"
              placeholderIcon="📷"
            />
            <div className="text-center">
              <h3 className="text-white font-bold text-lg">{currentItem.title}</h3>
              <p className="text-[var(--color-gray-400)] text-sm mt-1">{currentItem.description}</p>
              <p className="text-[var(--color-gray-600)] text-xs mt-1">
                {lightbox.index + 1} / {lightbox.items.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default GallerySection
