import { describe, expect, it } from 'vitest';
import { LOCALES } from '@shared/i18n/locale';
import { getUi, ui } from './ui';

function collect(value: unknown, prefix = ''): [string, unknown][] {
  if (typeof value === 'object' && value !== null) {
    return Object.entries(value).flatMap(([key, child]) =>
      collect(child, prefix ? `${prefix}.${key}` : key),
    );
  }
  return [[prefix, value]];
}

describe('ui', () => {
  it('todos los idiomas tienen exactamente las mismas claves', () => {
    const [base, ...resto] = LOCALES.map((lang) =>
      collect(ui[lang])
        .map(([key]) => key)
        .sort(),
    );
    for (const claves of resto) expect(claves).toEqual(base);
  });

  it('ningún texto está vacío', () => {
    for (const lang of LOCALES) {
      for (const [clave, valor] of collect(ui[lang])) {
        expect(typeof valor, clave).toBe('string');
        expect((valor as string).trim(), clave).not.toBe('');
      }
    }
  });

  it('los contadores incluyen {n}', () => {
    for (const lang of LOCALES) {
      expect(ui[lang].home.count.one).toContain('{n}');
      expect(ui[lang].home.count.other).toContain('{n}');
    }
  });

  it('getUi devuelve el diccionario del idioma', () => {
    expect(getUi('es')).toBe(ui.es);
    expect(getUi('en')).toBe(ui.en);
  });
});
