import type { ArticleSummary } from '@shared/articles/summary';
import type { CategoryId } from './categories';

/** Resumen de un artículo con la categoría ya tipada. */
export type Article = ArticleSummary<CategoryId>;
