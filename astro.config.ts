import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { normalizeBaseHref } from './src/shared/config/base';

const site = process.env.SITE_URL?.trim() || undefined;

export default defineConfig({
  base: normalizeBaseHref(process.env.BASE_HREF),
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
