import { createInstance } from 'i18next';
import { useMemo } from 'react';
import { initReactI18next, useTranslation } from 'react-i18next';

import { en } from './en';
import { createFormatters } from './format';
import { id } from './id';
import { languages, resolveLanguage, type Language } from './language';

export const resources = {
  id: { translation: id },
  en: { translation: en },
} satisfies Record<Language, { translation: typeof en }>;

export type TabId = keyof typeof en.tabs;

export function useFormatters() {
  const { i18n } = useTranslation();
  const language = resolveLanguage(i18n.resolvedLanguage);
  return useMemo(() => createFormatters(language), [language]);
}

export function createAppI18n(deviceLanguage: string | null | undefined) {
  const instance = createInstance();
  // Local resources make the correct labels available on the first render.
  void instance.use(initReactI18next).init({
    resources,
    lng: resolveLanguage(deviceLanguage),
    supportedLngs: [...languages],
    fallbackLng: 'en',
    initAsync: false,
    interpolation: { escapeValue: false },
  });
  return instance;
}
