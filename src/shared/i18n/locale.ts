import { withBase } from '@shared/config/base';

export const LOCALES = ['es', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'es';

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value);
}

export function otherLocale(lang: Locale): Locale {
  return lang === 'es' ? 'en' : 'es';
}

/** Ruta interna con idioma y base path: `localizedPath('es', 'articles/x/')`. */
export function localizedPath(lang: Locale, ruta = '', base?: string): string {
  return withBase(`${lang}/${ruta.replace(/^\/+/, '')}`, base);
}
