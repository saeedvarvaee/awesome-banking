import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Lighthouse serves the static build from the web root, so its preview must not
// inherit the GitHub Pages repository subpath used by the production build.
export default defineConfig({
  site: 'https://saeedvarvaee.github.io',
  base: '/',
  output: 'static',
  trailingSlash: 'always',
  vite: { plugins: [tailwindcss()] },
});
