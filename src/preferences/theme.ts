import { useState } from 'react';

export const themePreferences = ['light', 'dark', 'system'] as const;
export type ThemePreference = (typeof themePreferences)[number];

// Phase 5 can back this reactive interface with SQLite, keeping the user's
// preference separate from the current device appearance.
export interface ThemePreferenceStore {
  readonly preference: ThemePreference;
  setPreference(preference: ThemePreference): void;
}

export function useThemePreferenceStore(): ThemePreferenceStore {
  const [preference, setPreference] = useState<ThemePreference>('system');
  return { preference, setPreference };
}
