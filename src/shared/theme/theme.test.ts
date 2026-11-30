import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  THEME_KEY,
  getStorage,
  isTheme,
  nextTheme,
  readStoredTheme,
  resolveTheme,
  saveTheme,
} from './theme';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('isTheme / resolveTheme / nextTheme', () => {
  it('reconoce solo temas válidos', () => {
    expect(isTheme('claro')).toBe(true);
    expect(isTheme('oscuro')).toBe(true);
    expect(isTheme('azul')).toBe(false);
    expect(isTheme(null)).toBe(false);
  });

  it('prefiere lo guardado y cae a la preferencia del sistema', () => {
    expect(resolveTheme('claro', true)).toBe('claro');
    expect(resolveTheme('oscuro', false)).toBe('oscuro');
    expect(resolveTheme(null, true)).toBe('oscuro');
    expect(resolveTheme('basura', false)).toBe('claro');
  });

  it('alterna entre temas', () => {
    expect(nextTheme('claro')).toBe('oscuro');
    expect(nextTheme('oscuro')).toBe('claro');
  });
});

describe('almacenamiento', () => {
  it('lee un tema válido y descarta lo demás', () => {
    expect(readStoredTheme({ getItem: () => 'oscuro' })).toBe('oscuro');
    expect(readStoredTheme({ getItem: () => 'otro' })).toBeNull();
    expect(readStoredTheme({ getItem: () => null })).toBeNull();
    expect(readStoredTheme(undefined)).toBeNull();
  });

  it('no revienta si el storage lanza', () => {
    const roto = {
      getItem: () => {
        throw new Error('bloqueado');
      },
      setItem: () => {
        throw new Error('bloqueado');
      },
    };
    expect(readStoredTheme(roto)).toBeNull();
    expect(() => saveTheme(roto, 'claro')).not.toThrow();
  });

  it('guarda con la clave esperada', () => {
    const setItem = vi.fn();
    saveTheme({ setItem }, 'oscuro');
    expect(setItem).toHaveBeenCalledWith(THEME_KEY, 'oscuro');
    expect(() => saveTheme(undefined, 'oscuro')).not.toThrow();
  });

  it('getStorage devuelve el storage global o undefined si acceder lanza', () => {
    const storage = { getItem: vi.fn() };
    vi.stubGlobal('localStorage', storage);
    expect(getStorage()).toBe(storage);

    vi.unstubAllGlobals();
    Object.defineProperty(globalThis, 'localStorage', {
      configurable: true,
      get() {
        throw new Error('bloqueado');
      },
    });
    expect(getStorage()).toBeUndefined();
    Reflect.deleteProperty(globalThis, 'localStorage');
  });
});
