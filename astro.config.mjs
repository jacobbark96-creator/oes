import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import keystatic from '@keystatic/astro';
import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
  site: 'https://openenergyservices.co.uk',
  trailingSlash: 'ignore',
  adapter: cloudflare(),
  integrations: [
    react(), 
    tailwind(),
    keystatic(),
    sitemap({
      filter: (page) => !page.includes('/questionnaire') && !page.includes('/admin') && !page.includes('/keystatic')
    })
  ]
});
