export const languages = ['id', 'en'] as const;
export type Language = (typeof languages)[number];

export function resolveLanguage(code: string | null | undefined): Language {
  const primary = code?.toLowerCase().split(/[-_]/)[0];
  return languages.find((language) => language === primary) ?? 'en';
}
