import { describe, expect, it } from 'vitest';
import { formatDate, toIsoDate } from './date';

const fecha = new Date('2026-03-02T00:00:00Z');

describe('formatDate', () => {
  it('formatea en español e inglés', () => {
    expect(formatDate(fecha, 'es')).toBe('2 de marzo de 2026');
    expect(formatDate(fecha, 'en')).toBe('March 2, 2026');
  });
});

describe('toIsoDate', () => {
  it('devuelve solo la parte de fecha', () => {
    expect(toIsoDate(fecha)).toBe('2026-03-02');
  });
});
