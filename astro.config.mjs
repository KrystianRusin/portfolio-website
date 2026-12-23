// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://krystianrusin.com',
  integrations: [mdx(), sitemap()],
  markdown: {
    shikiConfig: { theme: 'vesper', wrap: false },
  },
});
