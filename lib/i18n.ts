export type Locale = 'en' | 'ar' | 'ru';

export const LOCALES: Locale[] = ['en', 'ar', 'ru'];

export const DEFAULT_LOCALE: Locale = 'en';

export function isValidLocale(value: string): value is Locale {
  return LOCALES.includes(value as Locale);
}

export function getDirection(locale: Locale): 'ltr' | 'rtl' {
  return locale === 'ar' ? 'rtl' : 'ltr';
}

export const LOCALE_LABELS: Record<Locale, { code: string; name: string; native: string }> = {
  en: { code: 'EN', name: 'English', native: 'English' },
  ar: { code: 'AR', name: 'Arabic', native: 'العربية' },
  ru: { code: 'RU', name: 'Russian', native: 'Русский' },
};
