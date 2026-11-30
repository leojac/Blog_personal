export interface ArticleData<C extends string = string> {
  title: string;
  description: string;
  date: Date;
  category: C;
  tags: string[];
  draft: boolean;
}

export interface ArticleEntryLike<C extends string = string> {
  /** `es/mi-articulo`: carpeta de idioma + slug, como lo entrega el loader `glob`. */
  id: string;
  body?: string;
  data: ArticleData<C>;
}

export interface ArticleSummary<C extends string = string> {
  id: string;
  lang: string;
  slug: string;
  title: string;
  description: string;
  date: Date;
  category: C;
  tags: string[];
  minutes: number;
}

export function splitEntryId(id: string): { lang: string; slug: string } {
  const separador = id.indexOf('/');
  if (separador === -1) return { lang: '', slug: id };
  return { lang: id.slice(0, separador), slug: id.slice(separador + 1) };
}

export function readingMinutes(text: string, wordsPerMinute = 200): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / wordsPerMinute));
}

export function toSummary<C extends string>(entry: ArticleEntryLike<C>): ArticleSummary<C> {
  const { lang, slug } = splitEntryId(entry.id);
  const { title, description, date, category, tags } = entry.data;
  return {
    id: entry.id,
    lang,
    slug,
    title,
    description,
    date,
    category,
    tags,
    minutes: readingMinutes(entry.body ?? ''),
  };
}

export function sortByDateDesc<T extends { date: Date }>(items: readonly T[]): T[] {
  return [...items].sort((a, b) => b.date.getTime() - a.date.getTime());
}

/** Misma categoría primero (más recientes), luego el resto; nunca incluye el artículo actual. */
export function relatedArticles<T extends { slug: string; category: string; date: Date }>(
  all: readonly T[],
  current: T,
  limit = 3,
): T[] {
  const others = all.filter((article) => article.slug !== current.slug);
  const sameCategory = sortByDateDesc(others.filter((a) => a.category === current.category));
  const rest = sortByDateDesc(others.filter((a) => a.category !== current.category));
  return [...sameCategory, ...rest].slice(0, limit);
}
