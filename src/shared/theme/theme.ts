export const THEMES = ['claro', 'oscuro'] as const;
export type Theme = (typeof THEMES)[number];
export const THEME_KEY = 'tema';

export function isTheme(value: unknown): value is Theme {
  return typeof value === 'string' && (THEMES as readonly string[]).includes(value);
}

/** Preferencia guardada si es válida; si no, la del sistema. */
export function resolveTheme(stored: unknown, prefersDark: boolean): Theme {
  if (isTheme(stored)) return stored;
  return prefersDark ? 'oscuro' : 'claro';
}

export function nextTheme(theme: Theme): Theme {
  return theme === 'oscuro' ? 'claro' : 'oscuro';
}

/** `localStorage` puede no existir o lanzar (modo privado, datos bloqueados). */
export function getStorage(): Storage | undefined {
  try {
    return globalThis.localStorage;
  } catch {
    return undefined;
  }
}

export function readStoredTheme(storage: Pick<Storage, 'getItem'> | undefined): Theme | null {
  try {
    const value = storage?.getItem(THEME_KEY);
    return isTheme(value) ? value : null;
  } catch {
    return null;
  }
}

export function saveTheme(storage: Pick<Storage, 'setItem'> | undefined, theme: Theme): void {
  try {
    storage?.setItem(THEME_KEY, theme);
  } catch {
    // Sin almacenamiento: el tema solo dura mientras la página esté abierta.
  }
}
