import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { existsSync } from 'node:fs';
import { normalizeBaseHref } from './src/shared/config/base';

// Astro lee esta configuración antes de cargar .env: se carga aquí sin pisar variables ya
// definidas (las de la terminal, CI o Docker ganan).
if (existsSync('.env')) process.loadEnvFile();

const site = process.env.SITE_URL?.trim() || undefined;

export default defineConfig({
  base: normalizeBaseHref(process.env.BASE_HREF),
  // Puerto asignado al proyecto; se cambia en .env con DEV_PORT.
  server: { port: Number(process.env.DEV_PORT) || 4322 },
  vite: {
    server: { strictPort: true },
    preview: { strictPort: true },
    // Sin scripts empaquetados en línea: la CSP solo necesita el hash del script de tema.
    build: { assetsInlineLimit: 0 },
  },
  site,
  integrations: site ? [sitemap()] : [],
  trailingSlash: 'always',
  build: { format: 'directory' },
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      defaultColor: false,
    },
  },
});
