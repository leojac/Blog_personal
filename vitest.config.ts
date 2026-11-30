import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

const ruta = (carpeta: string): string =>
  fileURLToPath(new URL(`./src/${carpeta}`, import.meta.url));

export default defineConfig({
  resolve: {
    alias: {
      '@components': ruta('components'),
      '@layouts': ruta('layouts'),
      '@data': ruta('data'),
      '@shared': ruta('shared'),
      '@assets': ruta('assets'),
      '@styles': ruta('styles'),
    },
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov'],
      include: ['src/**/*.ts'],
      exclude: ['src/**/*.test.ts', 'src/**/*.d.ts'],
      thresholds: { statements: 80, branches: 70, functions: 80, lines: 80 },
    },
  },
});
