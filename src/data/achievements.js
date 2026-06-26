// Data: Prestasi & Kejuaraan — PT. Bintara Football Indonesia
import ach1 from '../assets/images/achievement-1.jpg'
import ach2 from '../assets/images/achievement-2.jpg'
import ach3 from '../assets/images/achievement-3.jpg'
import ach4 from '../assets/images/achievement-4.jpg'

export const achievements = [
  {
    id: 1,
    title: 'Juara 1 Turnamen Danone Nations Cup',
    category: 'Nasional',
    year: '2023',
    position: 'Juara 1',
    positionBadge: '🥇',
    ageGroup: 'U-12',
    location: 'Jakarta',
    description: 'Tim U-12 berhasil meraih gelar juara pertama dalam ajang bergengsi Danone Nations Cup tingkat regional Jakarta-Bekasi, mengalahkan 24 tim peserta dari berbagai klub dan SSB.',
    photo: ach1,
  },
  {
    id: 2,
    title: 'Juara 2 Piala Gubernur Jawa Barat',
    category: 'Provinsi',
    year: '2022',
    position: 'Juara 2',
    positionBadge: '🥈',
    ageGroup: 'U-16',
    location: 'Bandung',
    description: 'Tim U-16 tampil gemilang dalam Piala Gubernur Jawa Barat, berhasil melaju hingga babak final dan meraih posisi runner-up dari 32 tim se-Jawa Barat.',
    photo: ach2,
  },
  {
    id: 3,
    title: 'Juara 1 Festival Sepak Bola Usia Dini',
    category: 'Regional',
    year: '2023',
    position: 'Juara 1',
    positionBadge: '🥇',
    ageGroup: 'U-8',
    location: 'Bekasi',
    description: 'Tim U-8 meraih kemenangan perdana di ajang Festival Sepak Bola Usia Dini Kota Bekasi, membuktikan kualitas program pembinaan usia dini SSB Bintara.',
    photo: ach3,
  },
  {
    id: 4,
    title: 'Juara 3 Liga Pelajar Regional Bekasi',
    category: 'Regional',
    year: '2022',
    position: 'Juara 3',
    positionBadge: '🥉',
    ageGroup: 'U-14',
    location: 'Bekasi',
    description: 'Tim U-14 meraih posisi ketiga dalam Liga Pelajar Regional Bekasi, menunjukkan konsistensi dan perkembangan signifikan dibanding tahun sebelumnya.',
    photo: ach4,
  },
  {
    id: 5,
    title: 'Juara 2 Turnamen Mini Soccer Piala Kota',
    category: 'Kota',
    year: '2021',
    position: 'Juara 2',
    positionBadge: '🥈',
    ageGroup: 'U-10',
    location: 'Bekasi',
    description: 'Prestasi membanggakan tim U-10 di turnamen Piala Kota Bekasi dengan mengalahkan banyak tim senior dalam kategori yang sama.',
    photo: ach1,
  },
  {
    id: 6,
    title: 'Peserta Piala Soeratin Tingkat Nasional',
    category: 'Nasional',
    year: '2023',
    position: 'Top 16',
    positionBadge: '⭐',
    ageGroup: 'U-17',
    location: 'Jakarta',
    description: 'Pencapaian bersejarah bagi SSB Bintara dengan lolosnya tim U-17 ke babak 16 besar Piala Soeratin tingkat nasional untuk pertama kalinya.',
    photo: ach2,
  },
]

export const achievementStats = [
  { label: 'Total Prestasi', value: '50+' },
  { label: 'Turnamen Diikuti', value: '80+' },
  { label: 'Gelar Juara', value: '20+' },
  { label: 'Siswa ke Akademi Pro', value: '12' },
]
