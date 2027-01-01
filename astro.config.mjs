import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// the deploy workflow passes the real address with --site and --base
export default defineConfig({
  site: 'http://localhost:4321',
  integrations: [react(), sitemap()],
  vite: { plugins: [tailwindcss()] },
});
