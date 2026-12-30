import type { Language } from './language';

const locales = { id: 'id-ID', en: 'en-US' } satisfies Record<Language, string>;

export function createFormatters(language: Language) {
  const locale = locales[language];
  const dateOptions = { day: 'numeric', month: 'long', year: 'numeric' } as const;
  const instant = new Intl.DateTimeFormat(locale, dateOptions);
  const calendar = new Intl.DateTimeFormat(locale, { ...dateOptions, timeZone: 'UTC' });
  const rupiah = new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });

  function formatDate(value: Date | string) {
    if (value instanceof Date) return instant.format(value);

    // A YYYY-MM-DD value must keep the same day in every device time zone.
    const iso = value + 'T00:00:00.000Z';
    const day = new Date(iso);
    if (!Number.isFinite(day.getTime()) || day.toISOString() !== iso) {
      throw new RangeError('Expected a valid YYYY-MM-DD calendar date');
    }
    return calendar.format(day);
  }

  function formatIDR(amount: number) {
    // Empty reporting periods can total zero. Individual expenses must be positive.
    if (!Number.isSafeInteger(amount) || amount < 0) {
      throw new RangeError('Expected a non-negative safe integer in rupiah');
    }
    return rupiah.format(amount);
  }

  return { formatDate, formatIDR };
}
