import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://sondinhvan.github.io',
  output: 'static',
  redirects: {
    '/students': '/people/',
    '/research/projects': '/research/research_theme',
  },
});
