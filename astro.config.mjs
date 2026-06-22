// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Static prototype — deploys to Cloudflare Pages with no server runtime.
  output: 'static',

  // TODO: replace with the production domain before deploy. Used for canonical
  // URLs, sitemap, and Open Graph absolute URLs.
  site: 'https://nestingtree.pages.dev',

  integrations: [react(), sitemap()],

  vite: {
    plugins: [tailwindcss()],
  },
});
