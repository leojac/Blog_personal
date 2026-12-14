/**
 * Controlador sin framework para Select.astro y MultiSelect.astro: el mismo comportamiento que
 * los componentes de React (patrón combobox + listbox del estándar de diseño). Lee el HTML que
 * pintan los componentes y avisa los cambios con el evento `select-change`.
 */
import {
  checkState,
  filterOptions,
  summarize,
  toggleAll,
  toggleValue,
  type SelectOption,
} from './selectOptions';

export const SELECT_CHANGE = 'select-change';

export interface SelectChangeDetail {
  values: string[];
}

export interface SelectHandle {
  getValues: () => string[];
  /** Cambia la selección sin emitir `select-change` (por ejemplo, al leer la URL). */
  setValues: (values: readonly string[]) => void;
}

const montados = new WeakMap<HTMLElement, SelectHandle>();

function requerido<T extends Element>(raiz: HTMLElement, selector: string): T {
  const elemento = raiz.querySelector<T>(selector);
  if (!elemento) throw new Error(`Select: falta ${selector}`);
  return elemento;
}

/** Monta el control una sola vez; si ya estaba montado, devuelve el mismo. */
export function mountSelect(raiz: HTMLElement): SelectHandle {
  const existente = montados.get(raiz);
  if (existente) return existente;

  const multiple = raiz.dataset.multiple !== undefined;
  const trigger = requerido<HTMLButtonElement>(raiz, '[data-select-trigger]');
  const texto = requerido<HTMLElement>(raiz, '[data-select-value]');
  const panel = requerido<HTMLElement>(raiz, '[data-select-panel]');
  const lista = requerido<HTMLElement>(raiz, '[role="listbox"]');
  const buscador = raiz.querySelector<HTMLInputElement>('[data-select-search]');
  const filaTodo = raiz.querySelector<HTMLElement>('[data-select-all]');
  const vacio = raiz.querySelector<HTMLElement>('[data-select-empty]');
  const filas = Array.from(raiz.querySelectorAll<HTMLElement>('[data-value]'));
  const opciones: SelectOption[] = filas.map((fila) => ({
    value: fila.dataset.value ?? '',
    label: fila.dataset.label ?? fila.textContent?.trim() ?? '',
  }));
  const textos = {
    all: raiz.dataset.allLabel ?? 'Todos',
    many: (n: number) => (raiz.dataset.manyLabel ?? '{n} seleccionadas').replace('{n}', String(n)),
  };
  const placeholder = raiz.dataset.placeholder ?? '';

  let valores = filas
    .filter((fila) => fila.getAttribute('aria-selected') === 'true')
    .map((fila) => fila.dataset.value ?? '');
  let abierto = false;
  let consulta = '';
  let activa = 0;

  const visibles = (): SelectOption[] => filterOptions(opciones, consulta);
  /** Filas que se recorren con el teclado: «Seleccionar todo» (si hay) y las opciones visibles. */
  const navegables = (): HTMLElement[] => {
    const valoresVisibles = new Set(visibles().map((opcion) => opcion.value));
    const visiblesFilas = filas.filter((fila) => valoresVisibles.has(fila.dataset.value ?? ''));
    return filaTodo && visiblesFilas.length > 0 ? [filaTodo, ...visiblesFilas] : visiblesFilas;
  };

  function pintar(): void {
    const opcionesVisibles = visibles();
    const valoresVisibles = new Set(opcionesVisibles.map((opcion) => opcion.value));
    const marcados = new Set(valores);

    filas.forEach((fila) => {
      const valor = fila.dataset.value ?? '';
      fila.hidden = !valoresVisibles.has(valor);
      fila.setAttribute('aria-selected', String(marcados.has(valor)));
      const casilla = fila.querySelector<HTMLElement>('[data-state]');
      if (casilla) casilla.dataset.state = marcados.has(valor) ? 'all' : 'none';
    });
    if (filaTodo) {
      const estado = checkState(opcionesVisibles, valores);
      filaTodo.hidden = opcionesVisibles.length === 0;
      filaTodo.setAttribute('aria-selected', String(estado === 'all'));
      const casilla = filaTodo.querySelector<HTMLElement>('[data-state]');
      if (casilla) casilla.dataset.state = estado;
    }
    if (vacio) vacio.hidden = opcionesVisibles.length > 0;

    const elegida = opciones.find((opcion) => opcion.value === valores[0]);
    texto.textContent = multiple
      ? summarize(opciones, valores, textos)
      : (elegida?.label ?? placeholder);
    texto.classList.toggle('is-placeholder', !multiple && !elegida);

    trigger.setAttribute('aria-expanded', String(abierto));
    panel.hidden = !abierto;

    const recorrido = navegables();
    activa = Math.min(activa, Math.max(recorrido.length - 1, 0));
    [filaTodo, ...filas].forEach((fila) => fila?.classList.remove('is-active'));
    const filaActiva = recorrido[activa];
    filaActiva?.classList.add('is-active');
    const destino = buscador ?? lista;
    if (filaActiva && abierto) {
      destino.setAttribute('aria-activedescendant', filaActiva.id);
      filaActiva.scrollIntoView?.({ block: 'nearest' });
    } else {
      destino.removeAttribute('aria-activedescendant');
    }
  }

  function emitir(): void {
    raiz.dispatchEvent(
      new CustomEvent<SelectChangeDetail>(SELECT_CHANGE, {
        detail: { values: [...valores] },
        bubbles: true,
      }),
    );
  }

  function alPulsarFuera(evento: PointerEvent): void {
    if (!raiz.contains(evento.target as Node)) cerrar(false);
  }

  function abrir(): void {
    abierto = true;
    consulta = '';
    if (buscador) buscador.value = '';
    const indice = multiple
      ? 0
      : navegables().findIndex((fila) => fila.dataset.value === valores[0]);
    activa = Math.max(indice, 0);
    pintar();
    (buscador ?? lista).focus();
    document.addEventListener('pointerdown', alPulsarFuera);
  }

  function cerrar(devolverFoco: boolean): void {
    abierto = false;
    document.removeEventListener('pointerdown', alPulsarFuera);
    pintar();
    if (devolverFoco) trigger.focus();
  }

  function elegir(fila: HTMLElement | undefined): void {
    if (!fila) return;
    if (fila === filaTodo) {
      valores = toggleAll(opciones, visibles(), valores);
    } else if (multiple) {
      valores = toggleValue(opciones, valores, fila.dataset.value ?? '');
    } else {
      valores = [fila.dataset.value ?? ''];
    }
    if (multiple) pintar();
    else cerrar(true);
    emitir();
  }

  function alTeclear(evento: KeyboardEvent): void {
    const ultima = navegables().length - 1;
    switch (evento.key) {
      case 'ArrowDown':
        evento.preventDefault();
        activa = Math.min(activa + 1, Math.max(ultima, 0));
        pintar();
        break;
      case 'ArrowUp':
        evento.preventDefault();
        activa = Math.max(activa - 1, 0);
        pintar();
        break;
      // Con buscador, Inicio y Fin mueven el cursor del texto.
      case 'Home':
        if (!buscador) {
          activa = 0;
          pintar();
        }
        break;
      case 'End':
        if (!buscador) {
          activa = Math.max(ultima, 0);
          pintar();
        }
        break;
      case 'Enter':
        evento.preventDefault();
        elegir(navegables()[activa]);
        break;
      case ' ':
        if (!buscador) {
          evento.preventDefault();
          elegir(navegables()[activa]);
        }
        break;
      case 'Escape':
        evento.preventDefault();
        evento.stopPropagation();
        cerrar(true);
        break;
      case 'Tab':
        cerrar(false);
        break;
    }
  }

  trigger.addEventListener('click', () => (abierto ? cerrar(false) : abrir()));
  trigger.addEventListener('keydown', (evento) => {
    if ((evento.key === 'ArrowDown' || evento.key === 'ArrowUp') && !abierto) {
      evento.preventDefault();
      abrir();
    }
  });
  (buscador ?? lista).addEventListener('keydown', alTeclear);
  buscador?.addEventListener('input', () => {
    consulta = buscador.value;
    activa = 0;
    pintar();
  });
  [filaTodo, ...filas].forEach((fila) => {
    if (!fila) return;
    // Evita que el clic quite el foco al buscador antes de elegir.
    fila.addEventListener('mousedown', (evento) => evento.preventDefault());
    fila.addEventListener('mousemove', () => {
      const indice = navegables().indexOf(fila);
      if (indice !== activa && indice >= 0) {
        activa = indice;
        pintar();
      }
    });
    fila.addEventListener('click', () => elegir(fila));
  });

  pintar();

  const control: SelectHandle = {
    getValues: () => [...valores],
    setValues: (nuevos) => {
      valores = multiple
        ? opciones.filter((opcion) => nuevos.includes(opcion.value)).map((opcion) => opcion.value)
        : nuevos.slice(0, 1).filter((valor) => opciones.some((opcion) => opcion.value === valor));
      pintar();
    },
  };
  montados.set(raiz, control);
  return control;
}

/** Monta todos los `[data-select]` de la página. Los componentes lo llaman solos. */
export function mountAllSelects(ambito: ParentNode = document): SelectHandle[] {
  return Array.from(ambito.querySelectorAll<HTMLElement>('[data-select]')).map(mountSelect);
}
