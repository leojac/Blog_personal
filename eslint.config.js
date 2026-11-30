import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import astro from 'eslint-plugin-astro';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const capasDeUi = ['@components/*', '@layouts/*', '**/components/**', '**/layouts/**'];

export default defineConfig(
  { ignores: ['dist/', '.astro/', 'coverage/', 'node_modules/'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...astro.configs.recommended,
  {
    languageOptions: { globals: { ...globals.browser } },
  },
  {
    files: ['scripts/**', '*.config.{js,cjs,ts}', '*.cjs'],
    languageOptions: { globals: { ...globals.node } },
  },
  {
    // Astro genera este archivo con una referencia triple requerida por su typecheck.
    files: ['src/env.d.ts'],
    rules: { '@typescript-eslint/triple-slash-reference': 'off' },
  },
  {
    files: ['src/data/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: capasDeUi,
              message: '`data` no puede importar componentes ni layouts.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/shared/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [...capasDeUi, '@data/*', '**/data/**'],
              message: '`shared` no puede importar componentes, layouts ni datos.',
            },
          ],
        },
      ],
    },
  },
);
