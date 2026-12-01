// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()]
  },

  // The case studies' code blocks are styled by global.css against the site's
  // two-colour palette, so Shiki's inline theme colours are turned off.
  markdown: {
    syntaxHighlight: false
  },

  integrations: [mdx()]
});