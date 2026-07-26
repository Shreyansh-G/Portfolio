// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// NOTE: update `site` once the Netlify domain is confirmed — it is what
// sitemap.xml, robots.txt and the og:url meta tag are built from.
export default defineConfig({
  site: 'https://shreyansh-gupta-ml.netlify.app',
  integrations: [sitemap()],
  build: {
    inlineStylesheets: 'auto',
  },
  // three.js is the heaviest dependency, but it needs no manualChunks config:
  // main.ts reaches it through a dynamic import(), so the bundler already
  // splits it into its own lazily-fetched chunk.
});
