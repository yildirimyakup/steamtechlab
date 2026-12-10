// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Alan adı değişirse src/config/site.ts içindeki url ile birlikte burayı da güncelleyin.
export default defineConfig({
  site: 'https://steamtechlab.com',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (p) => !p.includes('/indir/') })],
  build: { format: 'directory' },
});
