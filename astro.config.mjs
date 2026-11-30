import { defineConfig, envField } from 'astro/config';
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
  env: {
    schema: {
      KEYSTATIC_GITHUB_CLIENT_ID: envField.string({ context: "server", access: "secret", optional: true }),
      KEYSTATIC_GITHUB_CLIENT_SECRET: envField.string({ context: "server", access: "secret", optional: true }),
      KEYSTATIC_SECRET: envField.string({ context: "server", access: "secret", optional: true }),
      PUBLIC_KEYSTATIC_GITHUB_APP_SLUG: envField.string({ context: "client", access: "public", optional: true }),
      PUBLIC_SUPABASE_URL: envField.string({ context: "client", access: "public", optional: true }),
      PUBLIC_SUPABASE_ANON_KEY: envField.string({ context: "client", access: "public", optional: true })
    }
  },
  vite: {
    optimizeDeps: {
      exclude: ['astro:env/server', 'astro:env/client']
    }
  },
  integrations: [
    react(), 
    tailwind(),
    keystatic(),
    sitemap({
      filter: (page) => !page.includes('/questionnaire') && !page.includes('/admin') && !page.includes('/keystatic')
    })
  ]
});
