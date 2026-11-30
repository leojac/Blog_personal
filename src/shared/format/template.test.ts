import { describe, expect, it } from 'vitest';
import { countLabel, fillTemplate } from './template';

describe('fillTemplate', () => {
  it('reemplaza variables conocidas y conserva las desconocidas', () => {
    expect(fillTemplate('{a} y {b} y {c}', { a: 1, b: 'dos' })).toBe('1 y dos y {c}');
  });
});

describe('countLabel', () => {
  const etiquetas = { one: '{n} artículo', other: '{n} artículos' };

  it('usa singular solo para 1', () => {
    expect(countLabel(1, etiquetas)).toBe('1 artículo');
    expect(countLabel(0, etiquetas)).toBe('0 artículos');
    expect(countLabel(5, etiquetas)).toBe('5 artículos');
  });
});
