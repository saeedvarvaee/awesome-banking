import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://saeedvarvaee.github.io',
  base: process.env.ASTRO_BASE_PATH ?? '/awesome-banking',
  output: 'static',
  trailingSlash: 'always',
  vite: { plugins: [tailwindcss()] },
});
