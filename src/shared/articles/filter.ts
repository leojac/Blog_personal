export interface ArticleIndexItem {
  id: string;
  title: string;
  description: string;
  category: string;
  tags: readonly string[];
}

export interface ArticleFilters {
  query: string;
  categories: readonly string[];
}

/** Minúsculas, sin acentos y sin espacios sobrantes: "Gráficas" y "graficas" coinciden. */
export function normalizeText(value: string): string {
  return value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();
}

export function matchesFilters(item: ArticleIndexItem, filters: ArticleFilters): boolean {
  if (filters.categories.length > 0 && !filters.categories.includes(item.category)) return false;

  const terms = normalizeText(filters.query).split(/\s+/).filter(Boolean);
  if (terms.length === 0) return true;

  const haystack = normalizeText(
    [item.title, item.description, item.category, ...item.tags].join(' '),
  );
  return terms.every((term) => haystack.includes(term));
}

export function filterArticles(
  items: readonly ArticleIndexItem[],
  filters: ArticleFilters,
): string[] {
  return items.filter((item) => matchesFilters(item, filters)).map((item) => item.id);
}

/** Lee `?q=texto&cat=excel&cat=sql` desde `location.search`. */
export function parseFilters(search: string): ArticleFilters {
  const params = new URLSearchParams(search);
  return {
    query: params.get('q')?.trim() ?? '',
    categories: params.getAll('cat').filter(Boolean),
  };
}

/** Inverso de `parseFilters`: devuelve '' o una cadena que empieza con `?`. */
export function serializeFilters(filters: ArticleFilters): string {
  const params = new URLSearchParams();
  const query = filters.query.trim();
  if (query) params.set('q', query);
  for (const category of filters.categories) params.append('cat', category);
  const text = params.toString();
  return text ? `?${text}` : '';
}

function isIndexItem(value: unknown): value is ArticleIndexItem {
  if (typeof value !== 'object' || value === null) return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.id === 'string' &&
    typeof item.title === 'string' &&
    typeof item.description === 'string' &&
    typeof item.category === 'string' &&
    Array.isArray(item.tags) &&
    item.tags.every((tag) => typeof tag === 'string')
  );
}

/** Parsea el índice serializado en el HTML; ignora lo que no tenga la forma esperada. */
export function parseIndex(raw: string | undefined): ArticleIndexItem[] {
  if (!raw) return [];
  try {
    const data: unknown = JSON.parse(raw);
    return Array.isArray(data) ? data.filter(isIndexItem) : [];
  } catch {
    return [];
  }
}
