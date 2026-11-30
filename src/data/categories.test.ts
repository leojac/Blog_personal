import { describe, expect, it } from 'vitest';
import { LOCALES } from '@shared/i18n/locale';
import { CATEGORY_IDS, categories, categoryLabel } from './categories';

describe('categories', () => {
  it('hay un objeto por cada id declarado, sin duplicados', () => {
    const ids = categories.map((category) => category.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect([...ids].sort()).toEqual([...CATEGORY_IDS].sort());
  });

  it('cada categoría tiene etiqueta en todos los idiomas', () => {
    for (const category of categories) {
      for (const lang of LOCALES) {
        expect(category.label[lang].trim()).not.toBe('');
      }
    }
  });

  it('categoryLabel devuelve la etiqueta del idioma', () => {
    expect(categoryLabel('machine-learning', 'es')).toBe('Machine learning');
    expect(categoryLabel('sql', 'en')).toBe('SQL');
  });
});
