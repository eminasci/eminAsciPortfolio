import type { Locale, Localized, Text } from '../types/i18n';
import { ui } from './ui';

export const locales: readonly Locale[] = ['tr', 'en'];
export const defaultLocale: Locale = 'tr';

/** Astro.currentLocale → Locale (bilinmiyorsa varsayılan dil). */
export function getLocale(astro: { currentLocale?: string | undefined }): Locale {
  return astro.currentLocale === 'en' ? 'en' : 'tr';
}

export function useUi(locale: Locale) {
  return ui[locale];
}

/**
 * Site içi yolu dile göre öne ekler: varsayılan dil (tr) kökte, diğerleri /en/ altında.
 * l('en', '/#projects') → '/en/#projects',  l('tr', '/projects/x/') → '/projects/x/'
 */
export function l(locale: Locale, path: string): string {
  const localized = locale === defaultLocale ? path : path === '/' ? `/${locale}/` : `/${locale}${path}`;
  return withBase(localized);
}

/** astro.config'teki `base` (alt yol) değerini öne ekler: withBase('/favicon.svg') → '/repo/favicon.svg' */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base + path;
}

/** Çevrilebilir diziyi/stringi dile göre seçer. */
export function pick<T extends string | string[]>(value: T | Localized<T>, locale: Locale): T {
  if (typeof value === 'string' || Array.isArray(value)) return value as T;
  return (value[locale] ?? value.tr) as T;
}

/** Text → string; boş/null → "". */
export function tx(value: Text | null | undefined, locale: Locale): string {
  if (value == null) return '';
  return pick<string>(value, locale);
}

/** Aynı sayfanın her dildeki yolu. */
export type Alternates = Record<Locale, string>;

export function alternatesFor(path: string): Alternates {
  return { tr: l('tr', path), en: l('en', path) };
}
