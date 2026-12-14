import type { Locale } from '@shared/i18n/locale';
import type { CountLabels } from '@shared/format/template';

export interface Ui {
  languageName: string;
  skip: string;
  nav: {
    home: string;
    github: string;
    theme: { label: string; system: string; light: string; dark: string };
    language: string;
  };
  search: { label: string; placeholder: string; submit: string };
  home: { title: string; description: string; count: CountLabels; empty: string };
  filters: {
    title: string;
    categories: string;
    clear: string;
    all: string;
    selected: string;
    selectAll: string;
    search: string;
    noResults: string;
  };
  article: { back: string; minRead: string; related: string };
  notFound: { title: string; description: string; body: string; home: string };
  footer: { text: string };
}

export const ui: Record<Locale, Ui> = {
  es: {
    languageName: 'Español',
    skip: 'Saltar al contenido',
    nav: {
      home: 'Ir al inicio',
      github: 'Perfil de GitHub',
      theme: { label: 'Tema de color', system: 'Sistema', light: 'Claro', dark: 'Oscuro' },
      language: 'Cambiar idioma',
    },
    search: {
      label: 'Buscar artículos',
      placeholder: 'Buscar artículos…',
      submit: 'Buscar',
    },
    home: {
      title: 'Últimos artículos',
      description:
        'Notas para analizar datos con Excel, Python, SQL y machine learning, explicadas paso a paso.',
      count: { one: '{n} artículo', other: '{n} artículos' },
      empty: 'No encontramos artículos con esos filtros. Prueba con otra búsqueda.',
    },
    filters: {
      title: 'Filtros',
      categories: 'Categorías',
      clear: 'Limpiar filtros',
      all: 'Todas',
      selected: '{n} seleccionadas',
      selectAll: 'Seleccionar todo',
      search: 'Buscar categoría…',
      noResults: 'Sin resultados',
    },
    article: {
      back: 'Volver a los artículos',
      minRead: 'min de lectura',
      related: 'Sigue leyendo',
    },
    notFound: {
      title: 'Página no encontrada',
      description: 'La página que buscas no existe o cambió de lugar.',
      body: 'Revisa que la dirección esté bien escrita o vuelve al inicio para ver los artículos.',
      home: 'Ir al inicio',
    },
    footer: { text: 'Hecho con Astro. Contenido mockeado de ejemplo.' },
  },
  en: {
    languageName: 'English',
    skip: 'Skip to content',
    nav: {
      home: 'Go to home',
      github: 'GitHub profile',
      theme: { label: 'Color theme', system: 'System', light: 'Light', dark: 'Dark' },
      language: 'Change language',
    },
    search: {
      label: 'Search articles',
      placeholder: 'Search articles…',
      submit: 'Search',
    },
    home: {
      title: 'Latest articles',
      description:
        'Notes on analyzing data with Excel, Python, SQL and machine learning, explained step by step.',
      count: { one: '{n} article', other: '{n} articles' },
      empty: 'No articles match those filters. Try a different search.',
    },
    filters: {
      title: 'Filters',
      categories: 'Categories',
      clear: 'Clear filters',
      all: 'All',
      selected: '{n} selected',
      selectAll: 'Select all',
      search: 'Search category…',
      noResults: 'No results',
    },
    article: { back: 'Back to articles', minRead: 'min read', related: 'Keep reading' },
    notFound: {
      title: 'Page not found',
      description: 'The page you are looking for does not exist or has moved.',
      body: 'Check that the address is spelled correctly or go back home to see the articles.',
      home: 'Go to home',
    },
    footer: { text: 'Built with Astro. Mocked sample content.' },
  },
};

export function getUi(lang: Locale): Ui {
  return ui[lang];
}
