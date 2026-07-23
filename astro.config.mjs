// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { site } from './src/config/site.ts';

// https://astro.build/config
export default defineConfig({
  // Nach Anpassung von site.siteUrl automatisch gesetzt (z. B. Canonicals)
  site: site.siteUrl || undefined,
  vite: {
    plugins: [tailwindcss()],
  },
});
