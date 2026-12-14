// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from 'vitest';

import {
  mountAllSelects,
  mountSelect,
  SELECT_CHANGE,
  type SelectChangeDetail,
} from './selectController';

interface Fixture {
  multiple?: boolean;
  searchable?: boolean;
  values?: string[];
}

const OPCIONES = [
  ['dgo', 'Durango'],
  ['dgo2', 'DURANGO II'],
  ['lag', 'Matriz Laguna'],
  ['per', 'Periférico'],
] as const;

/** El mismo HTML que pintan Select.astro y MultiSelect.astro (sin iconos). */
function pintar({ multiple = false, searchable = true, values = [] }: Fixture = {}): HTMLElement {
  const filas = OPCIONES.map(
    ([valor, texto], i) =>
      `<li id="s-opcion-${i}" role="option" aria-selected="${values.includes(valor)}" data-value="${valor}" data-label="${texto}">` +
      `${multiple ? '<span class="select-check" data-state="none"></span>' : ''}<span>${texto}</span></li>`,
  ).join('');
  document.body.innerHTML = `
    <button type="button" id="fuera">fuera</button>
    <div class="select" data-select ${multiple ? 'data-multiple data-all-label="Todas" data-many-label="{n} sucursales"' : ''} data-placeholder="Elige">
      <label for="s">Sucursal</label>
      <button id="s" type="button" role="combobox" aria-expanded="false" data-select-trigger>
        <span data-select-value></span>
      </button>
      <div data-select-panel hidden>
        ${searchable ? '<input type="search" data-select-search />' : ''}
        <ul role="listbox" tabindex="${searchable ? -1 : 0}">
          ${multiple ? '<li id="s-todo" role="option" aria-selected="false" data-select-all><span class="select-check" data-state="none"></span>Seleccionar todo</li>' : ''}
          ${filas}
          <li data-select-empty hidden>Sin resultados</li>
        </ul>
      </div>
    </div>`;
  return document.querySelector<HTMLElement>('[data-select]')!;
}

const $ = <T extends HTMLElement>(selector: string): T => document.querySelector<T>(selector)!;
const fila = (valor: string): HTMLElement => $(`[data-value="${valor}"]`);
const teclear = (elemento: HTMLElement, key: string): void => {
  elemento.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
};
const buscar = (texto: string): void => {
  const entrada = $<HTMLInputElement>('[data-select-search]');
  entrada.value = texto;
  entrada.dispatchEvent(new Event('input'));
};

beforeEach(() => {
  document.body.innerHTML = '';
});

describe('Select (una opción)', () => {
  it('muestra el placeholder o la opción elegida', () => {
    pintar();
    mountSelect($('[data-select]'));
    expect($('[data-select-value]').textContent).toBe('Elige');

    pintar({ values: ['lag'] });
    mountSelect($('[data-select]'));
    expect($('[data-select-value]').textContent).toBe('Matriz Laguna');
  });

  it('abre con clic, enfoca el buscador y marca la opción actual como activa', () => {
    pintar({ values: ['lag'] });
    mountSelect($('[data-select]'));
    $('[data-select-trigger]').click();

    expect($('[data-select-trigger]').getAttribute('aria-expanded')).toBe('true');
    expect($('[data-select-panel]').hidden).toBe(false);
    expect(document.activeElement).toBe($('[data-select-search]'));
    expect(fila('lag').classList.contains('is-active')).toBe(true);
    expect($('[data-select-search]').getAttribute('aria-activedescendant')).toBe('s-opcion-2');
  });

  it('el buscador filtra sin acentos y avisa si no hay resultados', () => {
    pintar();
    mountSelect($('[data-select]'));
    $('[data-select-trigger]').click();

    buscar('periferico');
    expect(fila('per').hidden).toBe(false);
    expect(fila('dgo').hidden).toBe(true);

    buscar('zzz');
    expect($('[data-select-empty]').hidden).toBe(false);
  });

  it('teclado: flechas y Enter eligen, cierran, devuelven el foco y emiten el cambio', () => {
    const raiz = pintar();
    const control = mountSelect(raiz);
    const alCambiar = vi.fn();
    raiz.addEventListener(SELECT_CHANGE, (e) =>
      alCambiar((e as CustomEvent<SelectChangeDetail>).detail),
    );

    teclear($('[data-select-trigger]'), 'ArrowDown');
    const entrada = $('[data-select-search]');
    teclear(entrada, 'ArrowDown');
    teclear(entrada, 'Enter');

    expect(alCambiar).toHaveBeenCalledWith({ values: ['dgo2'] });
    expect(control.getValues()).toEqual(['dgo2']);
    expect($('[data-select-panel]').hidden).toBe(true);
    expect(document.activeElement).toBe($('[data-select-trigger]'));
  });

  it('se elige con el mouse', () => {
    pintar();
    const control = mountSelect($('[data-select]'));
    $('[data-select-trigger]').click();
    fila('per').click();
    expect(control.getValues()).toEqual(['per']);
  });

  it('Escape cierra sin cambiar y un clic fuera también cierra', () => {
    pintar({ values: ['dgo'] });
    const control = mountSelect($('[data-select]'));
    $('[data-select-trigger]').click();
    teclear($('[data-select-search]'), 'Escape');
    expect($('[data-select-panel]').hidden).toBe(true);
    expect(control.getValues()).toEqual(['dgo']);

    $('[data-select-trigger]').click();
    $('#fuera').dispatchEvent(new Event('pointerdown', { bubbles: true }));
    expect($('[data-select-panel]').hidden).toBe(true);
  });

  it('sin buscador: Inicio, Fin y Espacio sobre la lista', () => {
    pintar({ searchable: false });
    const control = mountSelect($('[data-select]'));
    $('[data-select-trigger]').click();
    const lista = $('[role="listbox"]');
    expect(document.activeElement).toBe(lista);

    teclear(lista, 'End');
    teclear(lista, ' ');
    expect(control.getValues()).toEqual(['per']);

    $('[data-select-trigger]').click();
    teclear(lista, 'Home');
    teclear(lista, 'Enter');
    expect(control.getValues()).toEqual(['dgo']);
  });

  it('setValues cambia sin emitir y descarta valores desconocidos', () => {
    const raiz = pintar();
    const control = mountSelect(raiz);
    const alCambiar = vi.fn();
    raiz.addEventListener(SELECT_CHANGE, alCambiar);

    control.setValues(['lag', 'per']);
    expect(control.getValues()).toEqual(['lag']);
    control.setValues(['x']);
    expect(control.getValues()).toEqual([]);
    expect(alCambiar).not.toHaveBeenCalled();
  });
});

describe('MultiSelect', () => {
  it('marca sin cerrar y resume con los textos propios', () => {
    pintar({ multiple: true });
    const control = mountSelect($('[data-select]'));
    expect($('[data-select-value]').textContent).toBe('Todas');

    $('[data-select-trigger]').click();
    fila('per').click();
    expect($('[data-select-value]').textContent).toBe('Periférico');
    fila('dgo').click();
    expect(control.getValues()).toEqual(['dgo', 'per']);
    expect($('[data-select-value]').textContent).toBe('2 sucursales');
    expect($('[data-select-panel]').hidden).toBe(false);
    expect($('[data-select-all] [data-state]').dataset.state).toBe('some');
  });

  it('«Seleccionar todo» con búsqueda solo toca lo visible', () => {
    pintar({ multiple: true, values: ['per'] });
    const control = mountSelect($('[data-select]'));
    $('[data-select-trigger]').click();
    buscar('dur');
    $('[data-select-all]').click();
    expect(control.getValues()).toEqual(['dgo', 'dgo2', 'per']);
    expect($('[data-select-all]').getAttribute('aria-selected')).toBe('true');

    buscar('zzz');
    expect($('[data-select-all]').hidden).toBe(true);
  });

  it('teclado: la primera fila es «Seleccionar todo» y Enter no cierra', () => {
    pintar({ multiple: true });
    const control = mountSelect($('[data-select]'));
    teclear($('[data-select-trigger]'), 'ArrowDown');
    const entrada = $('[data-select-search]');
    teclear(entrada, 'Enter');
    expect(control.getValues()).toEqual(['dgo', 'dgo2', 'lag', 'per']);
    teclear(entrada, 'ArrowDown');
    teclear(entrada, 'Enter');
    expect(control.getValues()).toEqual(['dgo2', 'lag', 'per']);
    expect($('[data-select-panel]').hidden).toBe(false);

    teclear(entrada, 'Tab');
    expect($('[data-select-panel]').hidden).toBe(true);
  });

  it('pasar el mouse mueve la fila activa', () => {
    pintar({ multiple: true });
    mountSelect($('[data-select]'));
    $('[data-select-trigger]').click();
    fila('lag').dispatchEvent(new Event('mousemove'));
    expect(fila('lag').classList.contains('is-active')).toBe(true);
  });
});

describe('montaje', () => {
  it('monta una sola vez y mountAllSelects encuentra todos', () => {
    const raiz = pintar();
    const [control] = mountAllSelects();
    expect(mountSelect(raiz)).toBe(control);
  });

  it('falla con un mensaje claro si falta una pieza', () => {
    document.body.innerHTML = '<div data-select></div>';
    expect(() => mountSelect($('[data-select]'))).toThrow('Select: falta [data-select-trigger]');
  });
});
