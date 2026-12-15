// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://gohmadein.github.io',
  base: '/vkg-netops-demo',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
  vite: {
    build: { chunkSizeWarningLimit: 700 },
  },
});
