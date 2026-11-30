/** Fecha larga en el idioma indicado; usa UTC para que no cambie según la zona horaria. */
export function formatDate(date: Date, locale: string): string {
  return new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(date);
}

/** `2026-03-02`, para el atributo `datetime` de `<time>`. */
export function toIsoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}
