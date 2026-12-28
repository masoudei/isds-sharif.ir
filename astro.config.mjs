// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import studioCMS from 'studiocms';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: process.env.SITE_URL || 'http://localhost:4321',
  output: 'server',
  adapter: node({ mode: 'standalone' }),
  integrations: [studioCMS()],
  vite: {
    plugins: [tailwindcss()],
    build: { cssMinify: false }
  }
});
