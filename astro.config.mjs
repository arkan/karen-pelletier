// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()]
  },
  server: {
    allowedHosts: true
  },
  site: "https://karenpelletier.ch",
  image: {
    service: {
      entrypoint: 'astro/assets/services/noop'
    }
  },
  integrations: [sitemap({
    filenameBase: "sitemap",
    filter: (page) => !page.includes('/prototype/')
  })],
});
