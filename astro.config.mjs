import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://openenergyservices.co.uk',
  trailingSlash: 'ignore',
  integrations: [
    react(), 
    tailwind(),
    sitemap({
      filter: (page) => !page.includes('/questionnaire') && !page.includes('/admin') && !page.includes('/keystatic')
    })
  ],
  output: 'static',
  build: {
    format: 'directory'
  }
});
