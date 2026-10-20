// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Endereço e prefixo vêm do ambiente de publicação (veja .github/workflows/deploy.yml).
  // Em desenvolvimento ficam vazios e o site roda em http://localhost:4321/
  site: process.env.SITE_URL || undefined,
  base: process.env.BASE_PATH || undefined,

  // CSS vai dentro do HTML: a página aparece sem esperar um arquivo extra (melhor no 4G)
  build: {
    inlineStylesheets: 'always',
  },

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [sitemap()]
});
