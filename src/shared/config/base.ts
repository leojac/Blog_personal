export function normalizeBaseHref(value?: string | null): string {
  const segmentos = (value ?? '').trim().split('/').filter(Boolean);
  return segmentos.length === 0 ? '/' : `/${segmentos.join('/')}/`;
}

const URL_EXTERNA = /^([a-z][a-z0-9+.-]*:|\/\/|#)/i;

export function withBase(ruta: string, base: string = import.meta.env.BASE_URL): string {
  if (URL_EXTERNA.test(ruta)) return ruta;
  return `${normalizeBaseHref(base)}${ruta.replace(/^\/+/, '')}`;
}
