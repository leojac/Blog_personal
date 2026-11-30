import type { Locale } from '@shared/i18n/locale';

export const CATEGORY_IDS = ['excel', 'python', 'machine-learning', 'sql'] as const;
export type CategoryId = (typeof CATEGORY_IDS)[number];

export interface Category {
  id: CategoryId;
  label: Record<Locale, string>;
}

/** Agregar una categoría = agregar un objeto aquí y su icono en `CategoryIcon.astro`. */
export const categories: readonly Category[] = [
  { id: 'excel', label: { es: 'Excel', en: 'Excel' } },
  { id: 'python', label: { es: 'Python', en: 'Python' } },
  { id: 'machine-learning', label: { es: 'Machine learning', en: 'Machine learning' } },
  { id: 'sql', label: { es: 'SQL', en: 'SQL' } },
];

export function categoryLabel(id: CategoryId, lang: Locale): string {
  return categories.find((category) => category.id === id)?.label[lang] ?? id;
}
