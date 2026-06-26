// Site-wide configuration — PT. Bintara Football Indonesia
export const SITE = {
  name: 'PT. Bintara Football Indonesia',
  shortName: 'Bintara Football',
  tagline: 'Mencetak Generasi Atlet Muda Terbaik Indonesia',
  slogan: '[Slogan akan disediakan oleh mitra]',

  // Contact
  whatsappNumber: '6281234567890', // TODO: ganti dengan nomor WA aktif dari mitra
  whatsappMessage: 'Halo, saya ingin mengetahui lebih lanjut tentang program latihan di PT. Bintara Football Indonesia.',
  email: 'info@bintarafootball.id',          // TODO: konfirmasi dari mitra
  phone: '+62 812-3456-7890',                // TODO: konfirmasi dari mitra

  // Location
  address: 'Bekasi, Jawa Barat, Indonesia',  // TODO: konfirmasi dari mitra
  googleMapsUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126763.7!2d106.9!3d-6.2!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zBekasi!5e0!3m2!1sid!2sid!4v1234567890',

  // Social Media
  instagram: 'https://instagram.com/bintarafootball',  // TODO: konfirmasi dari mitra
  facebook: 'https://facebook.com/bintarafootball',    // TODO: konfirmasi dari mitra
  youtube: 'https://youtube.com/@bintarafootball',     // TODO: konfirmasi dari mitra

  // Stats (for Hero Section)
  stats: [
    { label: 'Siswa Aktif', value: '150+' },
    { label: 'Pelatih Berlisensi', value: '8' },
    { label: 'Tahun Berdiri', value: '10+' },
    { label: 'Prestasi', value: '50+' },
  ],
}

// Navigation links
export const NAV_LINKS = [
  { label: 'Beranda', href: '#home' },
  { label: 'Tentang Kami', href: '#tentang' },
  { label: 'Program', href: '#program' },
  { label: 'Pelatih', href: '#pelatih' },
  { label: 'Kejuaraan', href: '#kejuaraan' },
  { label: 'Galeri', href: '#galeri' },
  { label: 'Testimoni', href: '#testimoni' },
  { label: 'Kontak', href: '#kontak' },
]

export default SITE;
