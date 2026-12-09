import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://developerresources.cyou',
  vite: {
    plugins: [tailwindcss()],
  },
});
