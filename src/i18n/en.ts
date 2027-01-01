import type { ThemePreference } from '@/preferences/theme';

export const en = {
  profile: {
    welcome: 'Welcome',
    session: 'Your profile stays on this device for this session only. Reloading starts a new session.',
    title: 'Local Profile',
    label: 'Display name',
    placeholder: 'Enter a display name',
    hint: 'Use up to {{max}} characters. This name appears on Today.',
    required: 'Enter a name with at least one non-space character.',
    tooLong: 'Shorten your name to {{max}} characters or fewer.',
    start: 'Get Started',
    save: 'Save name',
    saved: 'Name updated for this session.',
    greeting: 'Hello, {{name}}!',
  },
  tabs: {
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
    settings: { title: 'Settings' },
  },
  settings: {
    language: {
      title: 'Application Language',
      options: { id: 'Bahasa Indonesia', en: 'English' },
      description: 'Changes apply immediately. Reloading restores the device language, or English if unsupported.',
    },
    appearance: {
      title: 'Appearance',
      options: {
        light: 'Light Mode',
        dark: 'Dark Mode',
        system: 'System Default',
      } satisfies Record<ThemePreference, string>,
      description: 'Reloading or restarting the app resets the theme to System Default.',
    },
  },
};
