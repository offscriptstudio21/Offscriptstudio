import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

const SITE_URL = (process.env.SITE_URL || 'https://offscriptstudio21.vercel.app').replace(/\/$/, '');

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
  ],
  build: {
    inlineStylesheets: 'auto',
  },
});
