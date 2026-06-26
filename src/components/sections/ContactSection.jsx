// ContactSection — PT. Bintara Football Indonesia
import React from 'react'
import { SITE } from '../../constants/siteConfig'
import { getWhatsAppUrl } from '../../utils/whatsapp'
import SectionTitle from '../common/SectionTitle'
import AnimatedSection from '../ui/AnimatedSection'

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
)

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
)

const YouTubeIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
)

const contactItems = [
  {
    icon: '📱',
    label: 'WhatsApp',
    value: SITE.phone,
    href: getWhatsAppUrl(SITE.whatsappNumber, SITE.whatsappMessage),
    isExternal: true,
  },
  {
    icon: '✉️',
    label: 'Email',
    value: SITE.email,
    href: `mailto:${SITE.email}`,
  },
  {
    icon: '📍',
    label: 'Lokasi',
    value: SITE.address,
    href: null,
  },
]

const socialLinks = [
  { href: SITE.instagram, icon: <InstagramIcon />, label: 'Instagram', color: '#E1306C' },
  { href: SITE.facebook, icon: <FacebookIcon />, label: 'Facebook', color: '#1877F2' },
  { href: SITE.youtube, icon: <YouTubeIcon />, label: 'YouTube', color: '#FF0000' },
]

const ContactSection = () => {
  const waUrl = getWhatsAppUrl(SITE.whatsappNumber, SITE.whatsappMessage)

  return (
    <section
      id="kontak"
      className="py-24 md:py-32"
      style={{ background: 'var(--color-gray-900)' }}
    >
      <div className="section-container">
        {/* Header */}
        <AnimatedSection direction="up">
          <SectionTitle
            label="Kontak"
            title="Mari Bergabung Bersama Kami"
            subtitle="Hubungi kami untuk informasi pendaftaran, program latihan, atau peluang kerja sama."
            align="center"
          />
        </AnimatedSection>

        {/* Main CTA Banner */}
        <AnimatedSection direction="up" delay={150} className="mt-16">
          <div
            className="relative overflow-hidden rounded-3xl p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8"
            style={{
              background: 'linear-gradient(135deg, var(--color-red), var(--color-red-dark))',
            }}
          >
            {/* BG pattern */}
            <div className="absolute inset-0 opacity-10 pointer-events-none"
              style={{
                backgroundImage: 'radial-gradient(circle at 80% 50%, white 1px, transparent 1px)',
                backgroundSize: '30px 30px',
              }}
            />
            <div className="relative z-10 text-center md:text-left">
              <h3
                className="text-3xl md:text-4xl font-black text-white mb-3"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Daftarkan Anak Anda Sekarang!
              </h3>
              <p className="text-white/90 text-lg">
                Hubungi kami via WhatsApp untuk informasi lengkap dan pendaftaran.
              </p>
            </div>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="contact-whatsapp-cta"
              className="relative z-10 flex-shrink-0 flex items-center gap-3 px-10 py-5 rounded-2xl font-black text-lg bg-white hover:bg-gray-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl active:scale-95"
              style={{ color: 'var(--color-red)' }}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Hubungi via WhatsApp
            </a>
          </div>
        </AnimatedSection>

        {/* Contact Info + Map */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Contact Info */}
          <AnimatedSection direction="left">
            <div
              className="p-10 rounded-3xl border h-full flex flex-col gap-10"
              style={{
                background: 'var(--color-gray-800)',
                borderColor: 'var(--color-gray-700)',
              }}
            >
              <h3
                className="text-2xl font-black text-white"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Informasi Kontak
              </h3>

              {/* Contact Items */}
              <div className="flex flex-col gap-6">
                {contactItems.map((item, i) => (
                  <div key={i} className="flex items-start gap-5">
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
                      style={{ background: 'var(--color-gray-700)' }}
                    >
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-[var(--color-gray-400)] text-xs font-bold uppercase tracking-wider mb-1">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.isExternal ? '_blank' : undefined}
                          rel={item.isExternal ? 'noopener noreferrer' : undefined}
                          className="text-white font-bold text-lg hover:text-[var(--color-red)] transition-colors duration-200"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-white font-bold text-lg leading-relaxed">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social Media */}
              <div>
                <p className="text-[var(--color-gray-400)] text-xs font-bold uppercase tracking-wider mb-5">
                  Ikuti Kami
                </p>
                <div className="flex gap-4">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:scale-105"
                      style={{ background: social.color }}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Google Maps */}
          <AnimatedSection direction="right" delay={100}>
            <div className="rounded-3xl overflow-hidden border h-full min-h-[400px]"
              style={{ borderColor: 'var(--color-gray-700)' }}
            >
              <iframe
                title="Lokasi PT. Bintara Football Indonesia"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126744.64699637395!2d106.84647645!3d-6.23541055!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e698e7f3bafbcef%3A0x4177e5abf7be4e61!2sBekasi%2C%20West%20Java!5e0!3m2!1sen!2sid!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '350px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                aria-label="Peta lokasi PT. Bintara Football Indonesia"
              />
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
