import { useLocales } from 'expo-localization';

import type { ThemePreference } from '@/preferences/theme';

const en = {
  today: {
    title: 'Today',
    description: 'Your daily routine and progress will appear here.',
  },
  journal: {
    title: 'Journal',
    description: 'A space for your experiences, memories, and ideas.',
  },
  finance: {
    title: 'Finance',
    description: 'Your expenses will appear here, grouped by category and date.',
  },
  insights: {
    title: 'Statistics',
    description: 'Your streaks and progress over time will appear here.',
  },
  settings: {
    title: 'Settings',
    appearance: 'Appearance',
    options: {
      light: 'Light Mode',
      dark: 'Dark Mode',
      system: 'System Default',
    } satisfies Record<ThemePreference, string>,
    description: 'Reloading or restarting the app resets the theme to System Default.',
  },
};

export type TabId = keyof typeof en;

const id: typeof en = {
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
    description: 'Pantau streak dan perkembangan rutinitasmu dari waktu ke waktu.',
  },
  settings: {
    title: 'Pengaturan',
    appearance: 'Tampilan',
    options: {
      light: 'Mode Terang',
      dark: 'Mode Gelap',
      system: 'Ikuti Sistem',
    },
    description: 'Saat aplikasi dimuat ulang atau dimulai ulang, tema kembali ke Ikuti Sistem.',
  },
};

export function useTabCopy() {
  const [locale] = useLocales();
  return locale.languageCode === 'id' ? id : en;
}
