// Previews the site at the same path as GitHub Pages: node tools/serve.mjs
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { dirname, extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import cfg from './site.config.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const base = new URL(cfg.siteUrl).pathname;
const port = Number(process.env.PORT) || 4173;
const TYPE = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain', '.webmanifest': 'application/manifest+json' };
createServer(async (req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (path === '/' && base !== '/') { res.writeHead(302, { Location: base }).end(); return; }
  let file = path.startsWith(base) ? resolve(root, path.slice(base.length) || '.') : null;
  if (path.endsWith('/') && file) file = resolve(file, 'index.html');
  try {
    if (!file || !(file + sep).startsWith(root + sep)) throw new Error('outside');
    const body = await readFile(file);
    res.writeHead(200, { 'Content-Type': TYPE[extname(file)] || 'application/octet-stream' }).end(body);
  } catch { res.writeHead(404, { 'Content-Type': TYPE['.html'] }).end(await readFile(resolve(root, '404.html'))); }
}).listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}${base}`));
