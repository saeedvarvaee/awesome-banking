import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import remarkResolveDomainLinks from './src/lib/remark-resolve-domain-links.mjs';

export default defineConfig({
  site: 'https://saeedvarvaee.github.io',
  base: '/awesome-banking',
  output: 'static',
  trailingSlash: 'always',
  markdown: { remarkPlugins: [remarkResolveDomainLinks] },
  vite: { plugins: [tailwindcss()] },
});
