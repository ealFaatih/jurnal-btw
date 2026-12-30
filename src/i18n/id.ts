import type { en } from './en';

export const id: typeof en = {
  tabs: {
    today: {
      title: 'Hari ini',
      description: 'Rutinitas harian dan progresmu akan muncul di sini.',
    },
    journal: {
      title: 'Jurnal',
      description: 'Ruang untuk menyimpan pengalaman, kenangan, dan ide.',
    },
    finance: {
      title: 'Keuangan',
      description: 'Pengeluaranmu akan tampil di sini menurut kategori dan tanggal.',
    },
    insights: {
      title: 'Statistik',
      description: 'Pantau konsistensi dan perkembangan rutinitasmu dari waktu ke waktu.',
    },
    settings: { title: 'Pengaturan' },
  },
  settings: {
    language: {
      title: 'Bahasa Aplikasi',
      options: { id: 'Bahasa Indonesia', en: 'English' },
      description: 'Saat dimuat ulang, aplikasi mengikuti bahasa perangkat. Jika bahasa itu belum didukung, aplikasi memakai bahasa Inggris.',
    },
    appearance: {
      title: 'Tampilan',
      options: {
        light: 'Mode Terang',
        dark: 'Mode Gelap',
        system: 'Ikuti Sistem',
      },
      description: 'Saat aplikasi dimuat ulang atau dimulai ulang, tema kembali ke Ikuti Sistem.',
    },
  },
};
