import { useTranslation } from 'react-i18next';

import { resolveLanguage, type Language } from '@/i18n/language';

// The i18next instance holds the current session's preference. Phase 5 can
// restore and save this value through the same interface.
export interface LanguagePreferenceStore {
  readonly language: Language;
  setLanguage(language: Language): void;
}

export function useLanguagePreferenceStore(): LanguagePreferenceStore {
  const { i18n } = useTranslation();
  return {
    language: resolveLanguage(i18n.resolvedLanguage),
    setLanguage(language) {
      void i18n.changeLanguage(language);
    },
  };
}
