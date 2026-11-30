import { describe, expect, it } from 'vitest';
import {
  type ArticleIndexItem,
  filterArticles,
  matchesFilters,
  normalizeText,
  parseFilters,
  parseIndex,
  serializeFilters,
} from './filter';

const indice: ArticleIndexItem[] = [
  {
    id: 'tablas-dinamicas',
    title: 'Tablas dinámicas en 10 minutos',
    description: 'Resume miles de filas sin escribir una fórmula.',
    category: 'excel',
    tags: ['resumen', 'reportes'],
  },
  {
    id: 'limpieza-pandas',
    title: 'Limpieza de datos con pandas',
    description: 'Nulos, duplicados y tipos incorrectos.',
    category: 'python',
    tags: ['pandas'],
  },
  {
    id: 'regresion',
    title: 'Tu primer modelo de regresión',
    description: 'Entrena y evalúa un modelo con scikit-learn.',
    category: 'machine-learning',
    tags: ['scikit-learn'],
  },
];

describe('normalizeText', () => {
  it('quita acentos, mayúsculas y espacios', () => {
    expect(normalizeText('  Gráficas Dinámicas ')).toBe('graficas dinamicas');
  });
});

describe('matchesFilters', () => {
  it('sin filtros coincide todo', () => {
    expect(matchesFilters(indice[0]!, { query: '', categories: [] })).toBe(true);
  });

  it('busca sin importar acentos ni mayúsculas', () => {
    expect(matchesFilters(indice[0]!, { query: 'DINAMICAS', categories: [] })).toBe(true);
  });

  it('exige todos los términos', () => {
    expect(matchesFilters(indice[0]!, { query: 'tablas pandas', categories: [] })).toBe(false);
    expect(matchesFilters(indice[0]!, { query: 'tablas reportes', categories: [] })).toBe(true);
  });

  it('filtra por categoría', () => {
    expect(matchesFilters(indice[0]!, { query: '', categories: ['python'] })).toBe(false);
    expect(matchesFilters(indice[0]!, { query: '', categories: ['python', 'excel'] })).toBe(true);
  });
});

describe('filterArticles', () => {
  it('devuelve los ids que coinciden', () => {
    expect(filterArticles(indice, { query: 'modelo', categories: [] })).toEqual(['regresion']);
    expect(filterArticles(indice, { query: '', categories: [] })).toHaveLength(3);
    expect(filterArticles(indice, { query: 'zzz', categories: [] })).toEqual([]);
  });
});

describe('parseFilters / serializeFilters', () => {
  it('lee la query string', () => {
    expect(parseFilters('?q=%20excel%20&cat=excel&cat=sql&cat=')).toEqual({
      query: 'excel',
      categories: ['excel', 'sql'],
    });
    expect(parseFilters('')).toEqual({ query: '', categories: [] });
  });

  it('serializa y es inverso de parseFilters', () => {
    const filtros = { query: 'tablas dinámicas', categories: ['excel', 'sql'] };
    expect(parseFilters(serializeFilters(filtros))).toEqual(filtros);
  });

  it('devuelve cadena vacía sin filtros', () => {
    expect(serializeFilters({ query: '   ', categories: [] })).toBe('');
  });
});

describe('parseIndex', () => {
  it('parsea un índice válido', () => {
    expect(parseIndex(JSON.stringify(indice))).toEqual(indice);
  });

  it('descarta elementos con forma inválida', () => {
    const raw = JSON.stringify([indice[0], { id: 1 }, null, 'texto']);
    expect(parseIndex(raw)).toEqual([indice[0]]);
  });

  it('tolera entradas vacías, rotas o que no son arreglos', () => {
    expect(parseIndex(undefined)).toEqual([]);
    expect(parseIndex('')).toEqual([]);
    expect(parseIndex('{no es json')).toEqual([]);
    expect(parseIndex('{"a":1}')).toEqual([]);
  });
});
