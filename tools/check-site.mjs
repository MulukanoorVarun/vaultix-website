// Checks the built site. Run after every build: node tools/check-site.mjs
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { dirname, join, resolve, posix } from 'node:path';
import { fileURLToPath } from 'node:url';
import cfg from './site.config.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const base = new URL(cfg.siteUrl).pathname;
const errors = [];
const fail = (page, msg) => errors.push(`${page}: ${msg}`);
const walk = (dir) => readdirSync(join(root, dir), { withFileTypes: true }).flatMap((e) => (e.name.startsWith('.') || ['tools', 'docs', 'assets'].includes(e.name) ? [] : e.isDirectory() ? walk(posix.join(dir, e.name)) : e.name.endsWith('.html') ? [posix.join(dir, e.name)] : []));
const files = walk('.').filter((f) => !/^google[0-9a-f]+\.html$/.test(f));
const html = Object.fromEntries(files.map((f) => [f, readFileSync(join(root, f), 'utf8')]));
const ids = Object.fromEntries(files.map((f) => [f, [...html[f].matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])]));
const urlOf = (f) => cfg.siteUrl + f.replace(/(^|\/)index\.html$/, '$1');
const seen = { title: {}, description: {}, h1: {} };
const linked = new Set();
const sitemap = [...readFileSync(join(root, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)</g)].map((m) => m[1]);
const VOID = new Set(['meta', 'link', 'img', 'input', 'br', 'hr', 'path', 'circle', 'rect']);
// Claims the app can't support. The two pages that explain why we avoid them are exempt.
const BANNED = /end-to-end encrypt|zero[- ]knowledge|military[- ]grade|unhackable|100% (?:secure|private|safe)|bank-level|lifetime/i;
const MAY_NAME = ['security/index.html', 'blog/how-to-choose-a-password-manager/index.html', 'blog/what-makes-a-password-vault-secure/index.html'];

for (const f of files) {
  const s = html[f], nf = f === '404.html';
  const stack = [];
  for (const [, close, tag, self] of s.replace(/<script[\s\S]*?<\/script>/g, '').matchAll(/<(\/?)([a-z][a-z0-9]*)\b(?:"[^"]*"|[^">])*?(\/?)>/gi)) {
    if (VOID.has(tag) || self) continue;
    if (!close) stack.push(tag); else if (stack.pop() !== tag) { fail(f, `badly nested </${tag}>`); break; }
  }
  if (stack.length) fail(f, `unclosed <${stack.at(-1)}>`);
  const dupes = ids[f].filter((v, i, a) => a.indexOf(v) !== i);
  if (dupes.length) fail(f, `duplicate ids: ${dupes}`);
  const get = (re) => s.match(re)?.[1];
  const title = get(/<title>([^<]+)</), desc = get(/name="description" content="([^"]+)"/), h1 = get(/<h1>([\s\S]*?)<\/h1>/);
  if ((s.match(/<h1[ >]/g) || []).length !== 1) fail(f, 'needs exactly one h1');
  let last = 0;
  for (const [, n] of (s.match(/<main[\s\S]*<\/main>/)?.[0] || '').matchAll(/<h([1-6])[ >]/g)) { if (+n > last + 1) fail(f, `heading jumps from h${last} to h${n}`); last = +n; }
  if (!title || title.length > 65) fail(f, `title length ${title?.length}`);
  if (!nf) {
    if (!desc || desc.length < 70 || desc.length > 165) fail(f, `description length ${desc?.length}`);
    for (const [k, v] of Object.entries({ title, description: desc, h1 })) { if (seen[k][v]) fail(f, `same ${k} as ${seen[k][v]}`); seen[k][v] = f; }
    if (get(/rel="canonical" href="([^"]+)"/) !== urlOf(f)) fail(f, 'wrong canonical');
    if (get(/property="og:url" content="([^"]+)"/) !== urlOf(f)) fail(f, 'wrong og:url');
    if (/content="noindex/.test(s)) fail(f, 'is noindex');
    if (!sitemap.includes(urlOf(f))) fail(f, 'missing from sitemap');
    const og = get(/property="og:image" content="([^"]+)"/);
    if (!existsSync(join(root, og.replace(cfg.siteUrl, '')))) fail(f, 'og:image missing');
    const ld = get(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    try {
      const g = JSON.parse(ld)['@graph'];
      if (f !== 'index.html' && !g.some((x) => x['@type'] === 'BreadcrumbList')) fail(f, 'no breadcrumb data');
      if (/aggregateRating|"review"/.test(ld)) fail(f, 'ratings must be real, so none are allowed here');
      for (const [, u] of ld.matchAll(/"(https:[^"#]+)"/g)) if (u.startsWith(cfg.siteUrl)) { const p = u.slice(cfg.siteUrl.length); if (!existsSync(join(root, p === '' || p.endsWith('/') ? `${p}index.html` : p))) fail(f, `structured data points to missing ${u}`); }
    } catch (e) { fail(f, `structured data: ${e.message}`); }
  } else if (!/content="noindex/.test(s)) fail(f, 'should be noindex');
  if (!MAY_NAME.includes(f)) { const m = s.replace(/<[^>]+>/g, ' ').match(BANNED); if (m) fail(f, `unsupported claim: "${m[0]}"`); }
  if (/\{\{|undefined|\[object|\]\(|\*\*/.test(s.replace(/<script[\s\S]*?<\/script>/g, ''))) fail(f, 'template text left in the page');
  if (/\sstyle="/.test(s)) fail(f, 'inline style is blocked by the security policy');
  for (const [img] of s.matchAll(/<img [^>]+>/g)) { if (!/ alt="/.test(img)) fail(f, 'image without alt'); if (!/ width="\d+" height="\d+"/.test(img)) fail(f, 'image without size'); }
  const refs = [...s.matchAll(/\s(?:src|href)="([^"]*)"/g)].map((m) => m[1]).concat([...s.matchAll(/srcset="([^"]+)"/g)].flatMap((m) => m[1].split(', ').map((x) => x.split(' ')[0])));
  for (const ref of refs) {
    if (/^(https?:|mailto:|data:)/.test(ref)) continue;
    const [path, hash] = ref.split('#');
    let p = path.split('?')[0];
    p = p.startsWith(base) ? p.slice(base.length) : posix.normalize(posix.join(posix.dirname(f), p || posix.basename(f)));
    if (p === '' || p === '.' || p === './') p = 'index.html'; else if (p.endsWith('/')) p += 'index.html';
    if (!existsSync(join(root, p)) || statSync(join(root, p)).isDirectory()) { fail(f, `broken link ${ref}`); continue; }
    if (hash && ids[p] && !ids[p].includes(hash)) fail(f, `no #${hash} in ${p}`);
    if (p !== f) linked.add(p);
  }
}
for (const u of sitemap) if (!files.some((f) => urlOf(f) === u)) fail('sitemap.xml', `lists missing ${u}`);
for (const f of files) if (f !== '404.html' && !linked.has(f)) fail(f, 'no page links here');
if (errors.length) { console.log(errors.map((e) => `  x ${e}`).join('\n')); console.log(`\n${errors.length} problem(s) in ${files.length} pages`); process.exit(1); }
console.log(`All checks passed: ${files.length} pages, ${sitemap.length} in the sitemap.`);
