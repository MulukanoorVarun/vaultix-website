// Checks the site before deploying: balanced tags, local links and assets,
// in-page anchors, and that every page has a title, description and canonical.
// Run: node tools/check-site.mjs
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pages = ['index.html', 'privacy-policy.html', 'terms-of-service.html', '404.html'];
const tags = ['div', 'section', 'nav', 'header', 'footer', 'article', 'aside', 'main', 'h1', 'h2', 'h3', 'h4', 'p', 'ul', 'ol', 'li', 'span', 'button', 'a', 'table', 'thead', 'tbody', 'tr', 'th', 'td', 'details', 'summary', 'label', 'script', 'style', 'body', 'html', 'head', 'svg', 'symbol', 'output'];
let errors = 0;
const fail = (page, msg) => { errors++; console.log(`  ✗ ${page}: ${msg}`); };

const ids = {};
for (const page of pages) {
  const html = readFileSync(join(root, page), 'utf8');
  ids[page] = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
}

for (const page of pages) {
  const html = readFileSync(join(root, page), 'utf8');
  console.log(page);
  for (const tag of tags) {
    const open = (html.match(new RegExp(`<${tag}[\\s>]`, 'gi')) || []).length;
    const close = (html.match(new RegExp(`</${tag}>`, 'gi')) || []).length;
    if (open !== close) fail(page, `<${tag}> opened ${open}, closed ${close}`);
  }
  if (!/<title>[^<]+<\/title>/.test(html)) fail(page, 'missing <title>');
  if (page !== '404.html') {
    if (!/name="description"/.test(html)) fail(page, 'missing meta description');
    if (!/rel="canonical"/.test(html)) fail(page, 'missing canonical');
  }
  const dupes = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]).filter((v, i, a) => a.indexOf(v) !== i);
  if (dupes.length) fail(page, `duplicate ids: ${[...new Set(dupes)].join(', ')}`);

  for (const [, attr, raw] of html.matchAll(/\s(src|href)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|data:)/.test(raw)) continue;
    const [path, hash] = raw.split('#');
    if (path === '' && hash !== undefined) {
      if (!ids[page].has(hash)) fail(page, `anchor #${hash} not found`);
      continue;
    }
    const local = path.startsWith('/vaultix-website/') ? path.slice('/vaultix-website/'.length) || 'index.html' : path;
    if (!existsSync(join(root, local))) { fail(page, `${attr} → ${raw} missing`); continue; }
    if (hash && ids[local] && !ids[local].has(hash)) fail(page, `${raw}: anchor not found`);
  }
}
console.log(errors ? `\n${errors} problem(s) found` : '\nAll checks passed');
process.exit(errors ? 1 : 0);
