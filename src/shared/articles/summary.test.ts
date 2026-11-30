import { describe, expect, it } from 'vitest';
import {
  type ArticleEntryLike,
  readingMinutes,
  relatedArticles,
  sortByDateDesc,
  splitEntryId,
  toSummary,
} from './summary';

const entrada: ArticleEntryLike = {
  id: 'es/tablas-dinamicas',
  body: 'palabra '.repeat(450),
  data: {
    title: 'Tablas dinámicas',
    description: 'Resumen rápido',
    date: new Date('2026-03-02T00:00:00Z'),
    category: 'excel',
    tags: ['resumen'],
    draft: false,
  },
};

describe('splitEntryId', () => {
  it('separa idioma y slug', () => {
    expect(splitEntryId('es/tablas-dinamicas')).toEqual({ lang: 'es', slug: 'tablas-dinamicas' });
    expect(splitEntryId('en/a/b')).toEqual({ lang: 'en', slug: 'a/b' });
  });

  it('tolera ids sin carpeta de idioma', () => {
    expect(splitEntryId('solo-slug')).toEqual({ lang: '', slug: 'solo-slug' });
  });
});

describe('readingMinutes', () => {
  it('redondea hacia arriba y nunca baja de 1', () => {
    expect(readingMinutes('')).toBe(1);
    expect(readingMinutes('hola mundo')).toBe(1);
    expect(readingMinutes('a '.repeat(201))).toBe(2);
    expect(readingMinutes('a '.repeat(400), 100)).toBe(4);
  });
});

describe('toSummary', () => {
  it('construye el resumen con minutos de lectura', () => {
    expect(toSummary(entrada)).toEqual({
      id: 'es/tablas-dinamicas',
      lang: 'es',
      slug: 'tablas-dinamicas',
      title: 'Tablas dinámicas',
      description: 'Resumen rápido',
      date: new Date('2026-03-02T00:00:00Z'),
      category: 'excel',
      tags: ['resumen'],
      minutes: 3,
    });
  });

  it('usa 1 minuto cuando no hay cuerpo', () => {
    expect(toSummary({ ...entrada, body: undefined }).minutes).toBe(1);
  });
});

const lista = [
  { slug: 'a', category: 'excel', date: new Date('2026-01-01') },
  { slug: 'b', category: 'python', date: new Date('2026-02-01') },
  { slug: 'c', category: 'excel', date: new Date('2026-03-01') },
  { slug: 'd', category: 'sql', date: new Date('2026-04-01') },
];

describe('sortByDateDesc', () => {
  it('ordena de más reciente a más antiguo sin mutar', () => {
    const copia = [...lista];
    expect(sortByDateDesc(lista).map((x) => x.slug)).toEqual(['d', 'c', 'b', 'a']);
    expect(lista).toEqual(copia);
  });
});

describe('relatedArticles', () => {
  it('prioriza la misma categoría y excluye el actual', () => {
    expect(relatedArticles(lista, lista[0]!).map((x) => x.slug)).toEqual(['c', 'd', 'b']);
  });

  it('respeta el límite', () => {
    expect(relatedArticles(lista, lista[0]!, 1)).toHaveLength(1);
  });
});
