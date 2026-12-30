import { ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { createContext, useContext, useMemo, type PropsWithChildren } from 'react';
import { useColorScheme } from 'react-native';

import { useThemePreferenceStore, type ThemePreferenceStore } from '@/preferences/theme';
import { themes } from '@/theme';

type AppTheme = (typeof themes)[keyof typeof themes] & ThemePreferenceStore;
const AppThemeContext = createContext<AppTheme | null>(null);

export function AppThemeProvider({ children }: PropsWithChildren) {
  const { preference, setPreference } = useThemePreferenceStore();
  const deviceScheme = useColorScheme();
  const systemTheme = deviceScheme === 'dark' ? themes.dark : themes.light;
  const theme = preference === 'system' ? systemTheme : themes[preference];
  const value = useMemo(
    () => ({ ...theme, preference, setPreference }),
    [theme, preference, setPreference],
  );

  return (
    <AppThemeContext.Provider value={value}>
      <ThemeProvider value={theme.navigation}>
        <StatusBar style={theme.dark ? 'light' : 'dark'} />
        {children}
      </ThemeProvider>
    </AppThemeContext.Provider>
  );
}

export function useAppTheme() {
  const context = useContext(AppThemeContext);
  if (!context) {
    throw new Error('useAppTheme requires AppThemeProvider');
  }
  return context;
}
