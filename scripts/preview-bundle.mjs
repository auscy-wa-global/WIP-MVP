// Makes one clickable preview of all six built sites (dist/<key>/) in preview/,
// rewriting root links and links between the sites into relative links.
import { cpSync, readdirSync, readFileSync, writeFileSync, statSync, rmSync, mkdirSync } from 'node:fs';
import { join, relative, dirname, posix } from 'node:path';
import { SITES } from '../src/sites.mjs';

const out = 'preview';
rmSync(out, { recursive: true, force: true });
mkdirSync(out);
for (const key of Object.keys(SITES)) cpSync(join('dist', key), join(out, key), { recursive: true });

const domainToKey = Object.fromEntries(Object.entries(SITES).map(([k, s]) => [s.domain, k]));
function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}
for (const file of walk(out).filter((f) => f.endsWith('.html'))) {
  const rel = relative(out, file).split('\\').join('/');
  const siteKey = rel.split('/')[0];
  const fromDir = posix.dirname(rel);
  const toRel = (target) => {
    let [pathq, hash = ''] = target.split('#');
    const [path, query = ''] = pathq.split('?');
    const parts = path.replace(/^\//, '');
    const dest = posix.join(parts, 'index.html');
    let r = posix.relative(fromDir, dest);
    return r + (query ? `?${query}` : '') + (hash ? `#${hash}` : '');
  };
  let html = readFileSync(file, 'utf8');
  html = html.replace(/href="https:\/\/([a-z0-9.-]+)(\/[^"]*)?"/g, (m, host, path = '/') =>
    domainToKey[host] ? `href="${toRel(`/${domainToKey[host]}${path}`)}"` : m);
  html = html.replace(/href="\/([^"]*)"/g, (m, path) => `href="${toRel(`/${siteKey}/${path}`)}"`);
  writeFileSync(file, html);
}

const rows = Object.entries(SITES).map(([k, s]) =>
  `<li><a href="${k}/index.html"><b>${s.name}</b></a> <span>${s.domain} · ${s.tagline}</span></li>`).join('\n');
writeFileSync(join(out, 'index.html'), `<!DOCTYPE html><html lang="en-AU"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Network preview</title>
<style>:root{--bg:#f6f7f9;--ink:#0f1b2d;--muted:#4b5a6e;--line:#dde3ea;--brand:#0b5fff}@media (prefers-color-scheme: dark){:root:not([data-theme="light"]){--bg:#0c1320;--ink:#e8edf4;--muted:#a3b0c2;--line:#26324a;--brand:#5b8fff}}:root[data-theme="dark"]{--bg:#0c1320;--ink:#e8edf4;--muted:#a3b0c2;--line:#26324a;--brand:#5b8fff}
body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.6 system-ui,sans-serif}main{max-width:720px;margin:0 auto;padding:32px 16px}a{color:var(--brand)}li{padding:10px 0;border-bottom:1px solid var(--line);list-style:none}li span{display:block;color:var(--muted);font-size:14px}ul{padding:0}</style></head>
<body><main><h1>Network preview</h1><p>Draft sites built from the keyword map. Yellow text marks details still to add or check.</p><ul>${rows}</ul></main></body></html>`);
console.log('preview ready in', out);
