// Data: Program Latihan — PT. Bintara Football Indonesia

export const programs = [
  {
    id: 'u8',
    label: 'U-8',
    ageRange: '6 – 8 Tahun',
    title: 'Fun Football',
    description: 'Program pengenalan sepak bola yang menyenangkan dan interaktif. Fokus pada koordinasi dasar, kelincahan, dan kecintaan terhadap olahraga melalui permainan.',
    schedule: [
      { day: 'Sabtu', time: '07.00 – 09.00 WIB' },
      { day: 'Minggu', time: '07.00 – 09.00 WIB' },
    ],
    topics: ['Koordinasi dasar', 'Pengenalan bola', 'Dribbling sederhana', 'Permainan kelompok', 'Fun games'],
    color: 'from-blue-500 to-blue-700',
  },
  {
    id: 'u10',
    label: 'U-10',
    ageRange: '9 – 10 Tahun',
    title: 'Foundation',
    description: 'Membangun fondasi teknik dasar yang kuat. Siswa mulai diajarkan teknik passing, kontrol bola, dan pemahaman dasar permainan.',
    schedule: [
      { day: 'Sabtu', time: '07.00 – 09.30 WIB' },
      { day: 'Minggu', time: '07.00 – 09.30 WIB' },
    ],
    topics: ['Passing & kontrol', 'Dribbling & shooting', 'Heading dasar', 'Posisi bermain', 'Small-sided games'],
    color: 'from-green-500 to-green-700',
  },
  {
    id: 'u12',
    label: 'U-12',
    ageRange: '11 – 12 Tahun',
    title: 'Development',
    description: 'Pengembangan teknik dan pemahaman taktik dasar. Siswa mulai berlatih dalam format tim yang lebih terstruktur dan mengikuti kompetisi internal.',
    schedule: [
      { day: 'Selasa', time: '15.30 – 17.30 WIB' },
      { day: 'Sabtu', time: '07.00 – 10.00 WIB' },
      { day: 'Minggu', time: '07.00 – 10.00 WIB' },
    ],
    topics: ['Teknik individual', 'Taktik dasar tim', 'Set piece', 'Fitness dasar', 'Kompetisi internal'],
    color: 'from-yellow-500 to-orange-600',
  },
  {
    id: 'u14',
    label: 'U-14',
    ageRange: '13 – 14 Tahun',
    title: 'Performance',
    description: 'Program kompetitif dengan intensitas latihan yang meningkat. Fokus pada taktik tim, kondisi fisik, dan persiapan turnamen eksternal.',
    schedule: [
      { day: 'Selasa', time: '15.30 – 18.00 WIB' },
      { day: 'Kamis', time: '15.30 – 18.00 WIB' },
      { day: 'Sabtu', time: '07.00 – 10.00 WIB' },
    ],
    topics: ['Taktik tim lanjutan', 'Analisis pertandingan', 'Strength & conditioning', 'Mental training', 'Turnamen regional'],
    color: 'from-orange-500 to-red-600',
  },
  {
    id: 'u16',
    label: 'U-16',
    ageRange: '15 – 16 Tahun',
    title: 'Elite',
    description: 'Program elite untuk siswa berbakat dengan ambisi tinggi. Latihan intensif 3-4x seminggu dengan standar kepelatihan profesional.',
    schedule: [
      { day: 'Senin', time: '15.30 – 18.00 WIB' },
      { day: 'Rabu', time: '15.30 – 18.00 WIB' },
      { day: 'Jumat', time: '15.30 – 18.00 WIB' },
      { day: 'Sabtu', time: '07.00 – 10.30 WIB' },
    ],
    topics: ['Teknik & taktik profesional', 'Video analysis', 'Conditioning lanjutan', 'Nutrisi olahraga', 'Turnamen nasional'],
    color: 'from-red-600 to-red-800',
  },
  {
    id: 'u18',
    label: 'U-18+',
    ageRange: '17 Tahun ke atas',
    title: 'Senior Academy',
    description: 'Program untuk atlet senior dengan tujuan jangka panjang di dunia sepak bola profesional atau kompetisi perguruaan tinggi.',
    schedule: [
      { day: 'Senin', time: '15.30 – 18.30 WIB' },
      { day: 'Rabu', time: '15.30 – 18.30 WIB' },
      { day: 'Jumat', time: '15.30 – 18.30 WIB' },
      { day: 'Sabtu', time: '07.00 – 11.00 WIB' },
    ],
    topics: ['Persiapan profesional', 'Scouting & rekrutmen', 'Analisis video mendalam', 'Mental coaching', 'Jaringan karir sepak bola'],
    color: 'from-purple-600 to-purple-900',
  },
]

export const methods = [
  {
    icon: '📋',
    title: 'Kurikulum Terstruktur',
    description: 'Program latihan yang dirancang mengikuti standar PSSI dan metodologi kepelatihan modern untuk setiap kelompok umur.',
  },
  {
    icon: '🎯',
    title: 'Pendekatan Individual',
    description: 'Setiap siswa mendapat perhatian personal dari pelatih untuk memaksimalkan potensi dan mengatasi kelemahan spesifik.',
  },
  {
    icon: '📊',
    title: 'Evaluasi Berkala',
    description: 'Penilaian rutin setiap 3 bulan untuk memantau perkembangan teknis, fisik, dan mental siswa.',
  },
  {
    icon: '🏟️',
    title: 'Kompetisi Reguler',
    description: 'Keikutsertaan aktif dalam turnamen lokal dan nasional untuk mengasah mental bertanding dan pengalaman lapangan.',
  },
]

export const info = 'Jadwal latihan dapat berubah sewaktu-waktu. Jadwal tambahan dan informasi perubahan jadwal akan diinformasikan melalui WhatsApp Group masing-masing kelompok umur.'
