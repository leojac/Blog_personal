import { describe, expect, it } from 'vitest';
import { normalizeBaseHref, withBase } from './base';

describe('normalizeBaseHref', () => {
  it.each([
    [undefined, '/'],
    [null, '/'],
    ['', '/'],
    ['/', '/'],
    ['mi-sitio', '/mi-sitio/'],
    ['/mi-sitio', '/mi-sitio/'],
    ['/mi-sitio/', '/mi-sitio/'],
    [' //a//b/ ', '/a/b/'],
  ])('normaliza %j como %s', (entrada, esperado) => {
    expect(normalizeBaseHref(entrada)).toBe(esperado);
  });
});

describe('withBase', () => {
  it('antepone la base a rutas internas', () => {
    expect(withBase('foto.png', '/')).toBe('/foto.png');
    expect(withBase('/foto.png', '/mi-sitio/')).toBe('/mi-sitio/foto.png');
    expect(withBase('es/articles/uno/', '/blog')).toBe('/blog/es/articles/uno/');
  });

  it('devuelve la base cuando la ruta está vacía', () => {
    expect(withBase('', '/mi-sitio/')).toBe('/mi-sitio/');
  });

  it.each(['https://example.com/a', 'mailto:yo@example.com', '//cdn.example.com/x.js', '#seccion'])(
    'no toca la URL externa o ancla %s',
    (url) => {
      expect(withBase(url, '/mi-sitio/')).toBe(url);
    },
  );

  it('usa BASE_URL de Vite cuando no se indica base', () => {
    expect(withBase('x')).toBe(`${normalizeBaseHref(import.meta.env.BASE_URL)}x`);
  });
});
