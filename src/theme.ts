import { DarkTheme, DefaultTheme } from 'expo-router';
import type { TextStyle } from 'react-native';

export const brand = {
  primary: '#1B6B93',
  accent: '#A2FF86',
  onPrimary: '#FFFFFF',
  onAccent: '#16321C',
} as const;

export const colors = {
  light: {
    background: '#F5F7FA',
    surface: '#FFFFFF',
    text: '#163042',
    secondaryText: '#526575',
    border: '#DAE3EB',
    active: brand.primary,
    selectedSurface: '#E4F2FA',
    illustration: '#DCEEF6',
    detail: '#70B8D6',
  },
  dark: {
    background: '#12181D',
    surface: '#202A32',
    text: '#F2F7FA',
    secondaryText: '#B7C8D4',
    border: '#354654',
    active: brand.accent,
    selectedSurface: '#203C31',
    illustration: '#203A49',
    detail: '#70B8D6',
  },
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const radius = { sm: 8, md: 16, lg: 24, pill: 999 } as const;

export const typography = {
  brand: { fontSize: 19, lineHeight: 26, fontWeight: '700', letterSpacing: -0.5 },
  title: { fontSize: 32, lineHeight: 40, fontWeight: '700', letterSpacing: -0.8 },
  body: { fontSize: 16, lineHeight: 24, fontWeight: '400' },
  section: { fontSize: 18, lineHeight: 26, fontWeight: '600' },
  caption: { fontSize: 14, lineHeight: 21, fontWeight: '400' },
  tab: { fontSize: 12, lineHeight: 16, fontWeight: '500' },
} as const satisfies Record<string, TextStyle>;

function createTheme(base: typeof DefaultTheme, palette: (typeof colors)[keyof typeof colors]) {
  return {
    dark: base.dark,
    palette,
    navigation: {
      ...base,
      colors: {
        ...base.colors,
        primary: palette.active,
        background: palette.background,
        card: palette.surface,
        text: palette.text,
        border: palette.border,
      },
    },
  };
}

export const themes = {
  light: createTheme(DefaultTheme, colors.light),
  dark: createTheme(DarkTheme, colors.dark),
};
