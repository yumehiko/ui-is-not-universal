export const locales = ['ja', 'en'] as const;

export type Locale = (typeof locales)[number];
export type Direction = 'ltr' | 'rtl';

export const defaultLocale: Locale = 'ja';

const directions: Record<Locale, Direction> = {
  ja: 'ltr',
  en: 'ltr',
};

export function isLocale(value: string | undefined): value is Locale {
  return locales.some((locale) => locale === value);
}

export function directionForLocale(locale: Locale): Direction {
  return directions[locale];
}
