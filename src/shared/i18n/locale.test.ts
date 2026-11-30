import { describe, expect, it } from 'vitest';
import { DEFAULT_LOCALE, LOCALES, isLocale, localizedPath, otherLocale } from './locale';

describe('locale', () => {
  it('el idioma por defecto es uno de los soportados', () => {
    expect(LOCALES).toContain(DEFAULT_LOCALE);
  });

  it('isLocale acepta solo idiomas soportados', () => {
    expect(isLocale('es')).toBe(true);
    expect(isLocale('en')).toBe(true);
    expect(isLocale('fr')).toBe(false);
    expect(isLocale(undefined)).toBe(false);
    expect(isLocale(42)).toBe(false);
  });

  it('otherLocale alterna entre es y en', () => {
    expect(otherLocale('es')).toBe('en');
    expect(otherLocale('en')).toBe('es');
  });

  it('localizedPath respeta idioma y base', () => {
    expect(localizedPath('es', '', '/')).toBe('/es/');
    expect(localizedPath('en', '/articles/x/', '/blog/')).toBe('/blog/en/articles/x/');
  });
});
