import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || 'https://mbarquitetura.com.br',
  output: 'static',
  adapter: vercel(),
  integrations: [
    sitemap(),
  ],
  build: {
    inlineStylesheets: 'always',
  },
  vite: {
    ssr: {
      external: ['svgo'],
    },
  },
});
