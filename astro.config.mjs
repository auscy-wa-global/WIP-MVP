// One Astro project builds six sites. Pick the site with SITE_KEY, e.g.
//   SITE_KEY=auscy npx astro build --outDir dist/auscy
import { defineConfig } from 'astro/config';
import { SITES } from './src/sites.mjs';

const key = process.env.SITE_KEY || 'auscy';
if (!SITES[key]) throw new Error(`Unknown SITE_KEY "${key}". Use one of: ${Object.keys(SITES).join(', ')}`);

export default defineConfig({
  site: `https://${SITES[key].domain}`,
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
