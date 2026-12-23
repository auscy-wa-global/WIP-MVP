// Builds every site into dist/<site key>/ . Run: npm run build:all
import { execSync } from 'node:child_process';
import { SITES } from '../src/sites.mjs';

for (const key of Object.keys(SITES)) {
  console.log(`\n=== ${key} (${SITES[key].domain}) ===`);
  execSync(`npx astro build --outDir dist/${key}`, { stdio: 'inherit', env: { ...process.env, SITE_KEY: key } });
}
