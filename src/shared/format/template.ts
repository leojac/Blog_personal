export interface CountLabels {
  one: string;
  other: string;
}

/** Reemplaza `{nombre}` por su valor; deja intacto lo que no se pueda resolver. */
export function fillTemplate(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    Object.hasOwn(values, key) ? String(values[key]) : match,
  );
}

export function countLabel(count: number, labels: CountLabels): string {
  return fillTemplate(count === 1 ? labels.one : labels.other, { n: count });
}
