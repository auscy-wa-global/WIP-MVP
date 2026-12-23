// Checks the pages against the keyword-map rules: one owner per primary keyword,
// every parent ID exists, primary keyword appears in title or H1, meta length.
// Run: npm run check:map
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const root = 'src/content/pages';
const pages = [];
for (const site of readdirSync(root)) {
  for (const f of readdirSync(join(root, site))) {
    const txt = readFileSync(join(root, site, f), 'utf8');
    const fm = {};
    for (const line of txt.split('\n---')[0].split('\n').slice(1)) {
      const i = line.indexOf(': ');
      if (i > 0) fm[line.slice(0, i)] = JSON.parse(line.slice(i + 2));
    }
    pages.push({ file: join(site, f), ...fm });
  }
}
const ids = new Set(pages.map((p) => p.id));
const seen = {};
const issues = [];
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ').trim();
for (const p of pages) {
  if (p.primary !== 'none') {
    const k = norm(p.primary);
    if (seen[k]) issues.push(`CLASH ${p.id} and ${seen[k]} share "${p.primary}"`);
    seen[k] = p.id;
    const words = norm(p.primary).split(' ').filter((w) => w.length > 3);
    const hay = norm(`${p.title} ${p.h1}`);
    const hit = words.filter((w) => hay.includes(w)).length;
    if (words.length && hit / words.length < 0.5) issues.push(`WEAK  ${p.id} title/H1 carry few words of "${p.primary}"`);
  }
  for (const par of p.linksUpTo || []) if (!ids.has(par)) issues.push(`LINK  ${p.id} links up to missing ${par}`);
  if (p.meta && (p.meta.length < 70 || p.meta.length > 165)) issues.push(`META  ${p.id} description is ${p.meta.length} characters`);
}
console.log(`${pages.length} pages checked`);
console.log(issues.length ? issues.join('\n') : 'No issues');
