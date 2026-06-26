// Data: Pelatih — PT. Bintara Football Indonesia
import coachPhoto1 from '../assets/images/coach-1.jpg'
import coachPhoto2 from '../assets/images/coach-2.jpg'
import coachPhoto3 from '../assets/images/coach-3.jpg'

export const coaches = [
  {
    id: 1,
    name: 'Budi Santoso',
    role: 'Kepala Pelatih',
    photo: coachPhoto1,
    license: 'Lisensi B PSSI',
    experience: '12 Tahun',
    specialization: 'Taktik & Pengembangan Tim',
    bio: 'Budi Santoso adalah kepala pelatih berpengalaman yang telah mendedikasikan lebih dari satu dekade dalam pembinaan sepak bola usia muda. Dengan lisensi B PSSI dan pengalaman menangani berbagai kelompok umur, beliau dikenal dengan pendekatan yang terstruktur namun menyenangkan.',
    achievements: [
      'Juara 1 Turnamen Regional Bekasi 2022',
      'Juara 2 Piala Gubernur Jawa Barat 2021',
      'Pelatih Terbaik Liga Pelajar 2020',
    ],
    certifications: ['Lisensi B PSSI', 'AFC D License', 'Sertifikat Kepelatihan GK'],
    handles: ['U-14', 'U-16'],
  },
  {
    id: 2,
    name: 'Rizky Pratama',
    role: 'Pelatih Senior',
    photo: coachPhoto2,
    license: 'Lisensi C PSSI',
    experience: '8 Tahun',
    specialization: 'Teknik Individual & Fisik',
    bio: 'Rizky Pratama membawa semangat dan energi tinggi dalam setiap sesi latihan. Mantan pemain semi-profesional ini memiliki keahlian khusus dalam pengembangan teknik individual dan program kondisi fisik pemain.',
    achievements: [
      'Juara 1 Danone Nations Cup Regional 2022',
      'Juara 3 Piala Asprov 2021',
      'Membina 5 siswa yang bergabung ke akademi profesional',
    ],
    certifications: ['Lisensi C PSSI', 'Sertifikat Strength & Conditioning'],
    handles: ['U-12', 'U-14'],
  },
  {
    id: 3,
    name: 'Agus Hidayat',
    role: 'Pelatih Junior',
    photo: coachPhoto3,
    license: 'Lisensi D PSSI',
    experience: '5 Tahun',
    specialization: 'Pengembangan Anak & Fun Football',
    bio: 'Agus Hidayat adalah pelatih muda penuh dedikasi yang berspesialisasi dalam program usia dini. Dengan pendekatan bermain yang menyenangkan, ia berhasil membangun kecintaan sepak bola pada siswa-siswa termuda.',
    achievements: [
      'Juara 1 Festival Sepak Bola Usia Dini 2023',
      'Juara 2 Turnamen Mini Soccer U-10 2022',
    ],
    certifications: ['Lisensi D PSSI', 'Sertifikat Grassroots Football'],
    handles: ['U-8', 'U-10'],
  },
]
