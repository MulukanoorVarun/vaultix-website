// Makes every image the site uses, with a local Chrome or Edge.
//   node tools/images.mjs          only missing images
//   node tools/images.mjs --all    everything again
import { readFileSync, readdirSync, existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { SCENES } from './scenes.mjs';
import { dial } from './dial.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const all = process.argv.includes('--all');
const browser = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome'].find((p) => p && existsSync(p));
if (!browser) { console.error('Chrome or Edge not found. Set CHROME_PATH to its location.'); process.exit(1); }
const data = (p, type) => `data:${type};base64,${readFileSync(join(root, p)).toString('base64')}`;
const need = (p) => all || !existsSync(join(root, p));
for (const d of ['assets/covers', 'assets/icons', 'assets/screens', 'assets/images']) mkdirSync(join(root, d), { recursive: true });

const base = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:J;font-weight:400 800;src:url(${data('assets/fonts/plus-jakarta-sans.woff2', 'font/woff2')})}
@font-face{font-family:M;font-weight:400 700;src:url(${data('assets/fonts/jetbrains-mono.woff2', 'font/woff2')})}
*{box-sizing:border-box}body{margin:0;width:1200px;height:630px;overflow:hidden;position:relative;background:#0B1022;color:#EEF1FB;font-family:J;font-weight:600}
.scene{position:absolute;inset:0;transform:scale(1.12)}.scene>svg{position:absolute;inset:0;width:1200px;height:630px}.dial{position:absolute;width:980px;height:980px;left:110px;top:-175px;color:#4A5594}.dial.og{left:445px}.dial svg{width:100%;height:100%}
.panel{position:absolute;left:280px;top:50%;transform:translateY(-50%);background:#151C36;border:2px solid #2B3460;border-radius:30px;padding:14px 34px;box-shadow:0 40px 80px #0008}
.row{display:flex;align-items:center;gap:20px;height:88px;font-size:30px;border-bottom:2px solid #232B50}.row:last-child{border:0}.row i{width:18px;height:18px;border-radius:6px;background:#7C83FF}.row b{font-weight:600;flex:1;white-space:nowrap}.row span{font-family:M;color:#A9B1D6;font-size:27px}
.good span{color:#34D399}.good i{background:#34D399}.warn span{color:#FBBF24}.warn i{background:#FBBF24}
.sw{width:76px;height:42px;border-radius:21px;background:#2B3460;position:relative}.sw:after{content:"";position:absolute;width:32px;height:32px;border-radius:50%;background:#A9B1D6;left:5px;top:5px}.sw.on{background:#10B981}.sw.on:after{left:39px;background:#fff}
.tag,.chip,.note{position:absolute;font-size:30px;padding:16px 28px;border-radius:18px;white-space:nowrap}.tag.ok{background:#0F3D36;color:#6EE7B7;border:2px solid #10B981}.chip.bad{background:#3B1730;color:#FDA4AF;border:2px solid #FB7185;width:230px;text-align:center;padding:12px}.note{background:#FDE68A;color:#3B2F05;font-family:M;border-radius:6px;font-size:34px;padding:24px 30px}
.arrow{position:absolute;font-size:70px;color:#7C83FF}.big{position:absolute;left:110px;top:225px;font:600 92px M;letter-spacing:.01em}.big em{font-style:normal;color:#7DD3FC}.big u{text-decoration:none;color:#F0ABFC}.bar{position:absolute;left:115px;top:390px;width:970px;height:16px;border-radius:8px;background:#232B50}.bar i{display:block;height:100%;width:100%;border-radius:8px;background:#34D399}
.cipher{position:absolute;left:225px;top:105px;font:500 66px/1.42 M;color:#A5B4FC}.chrome{display:flex;gap:10px;padding:18px 0}.chrome s{width:16px;height:16px;border-radius:50%;background:#3A4275}
.brand{position:absolute;left:80px;top:62px;display:flex;align-items:center;gap:18px;font-size:34px;font-weight:700}.brand img{width:64px;border-radius:16px}h1{position:absolute;left:80px;top:178px;width:620px;margin:0;font-size:74px;line-height:1.04;letter-spacing:-.035em;font-weight:700}p{position:absolute;left:80px;bottom:62px;margin:0;font-size:29px;color:#A9B1D6}.phone{position:absolute;left:760px;top:60px;width:350px}
</style>`;
const bgFor = (og) => `<div class="dial${og ? " og" : ""}">${dial('')}</div>`;
const bg = bgFor(false);
const ogHtml = `${base}${bgFor(true)}<div class="brand"><img src="${data('tools/source/logo-512.png', 'image/png')}">Vaultix</div><h1>The password manager that stays on your phone</h1><p>No account. Encrypted with AES-256-GCM.</p><img class="phone" src="${data('tools/source/screens/home.png', 'image/png')}">`;

const work = mkdtempSync(join(tmpdir(), 'vaultix-images-'));
const child = spawn(browser, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${join(work, 'profile')}`, '--no-first-run', '--hide-scrollbars', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
const port = await new Promise((ok, no) => { let s = ''; child.stderr.on('data', (d) => { s += d; const m = s.match(/127\.0\.0\.1:(\d+)/); if (m) ok(m[1]); }); setTimeout(() => no(new Error('Browser did not start')), 20000).unref(); });
const target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page');
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => { ws.onopen = r; });
let id = 0; const waiting = {}; let loaded = () => {};
ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id) waiting[m.id](m.result); else if (m.method === 'Page.loadEventFired') loaded(); };
const send = (method, params = {}) => new Promise((r) => { waiting[++id] = r; ws.send(JSON.stringify({ id, method, params })); });
await send('Page.enable');
const show = async (html) => {
  await send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });
  const file = join(work, 'page.html'); writeFileSync(file, html);
  const done = new Promise((r) => { loaded = r; });
  await send('Page.navigate', { url: pathToFileURL(file).href }); await done;
  await send('Runtime.evaluate', { expression: 'Promise.all([document.fonts.ready,...[...document.images].map(i=>i.decode())]).then(()=>1)', awaitPromise: true });
};
const shoot = async (out, format, quality, scale) => writeFileSync(join(root, out), Buffer.from((await send('Page.captureScreenshot', { format, quality, clip: { x: 0, y: 0, width: 1200, height: 630, scale } })).data, 'base64'));
// Resizes an image in the page, which keeps transparent corners.
const resize = async (src, width, type, quality) => {
  const expression = `(async()=>{const i=new Image();i.src=${JSON.stringify(data(src, 'image/png'))};await i.decode();const c=document.createElement('canvas');c.width=${width};c.height=Math.round(i.naturalHeight*${width}/i.naturalWidth);const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(i,0,0,c.width,c.height);return c.toDataURL('${type}',${quality}).split(',')[1]})()`;
  return Buffer.from((await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result.value, 'base64');
};
let made = 0;
const put = (p, buf) => { writeFileSync(join(root, p), buf); made++; };

await show(base);
for (const f of readdirSync(join(root, 'tools/source/screens'))) for (const w of [272, 544]) {
  const out = `assets/screens/${f.replace('.png', '')}-${w}.webp`;
  if (need(out)) put(out, await resize(`tools/source/screens/${f}`, w, 'image/webp', 0.86));
}
const logo = 'tools/source/logo-512.png';
for (const [out, w, type] of [['logo-96.webp', 96, 'image/webp'], ['icon-180.png', 180, 'image/png'], ['icon-192.png', 192, 'image/png'], ['icon-512.png', 512, 'image/png']]) if (need(`assets/icons/${out}`)) put(`assets/icons/${out}`, await resize(logo, w, type, 0.9));
if (need('favicon.ico')) {
  const parts = [await resize(logo, 32, 'image/png'), await resize(logo, 48, 'image/png')];
  const head = Buffer.alloc(6 + 32); head.writeUInt16LE(1, 2); head.writeUInt16LE(2, 4);
  let at = 38; parts.forEach((b, i) => { const o = 6 + i * 16; head[o] = head[o + 1] = [32, 48][i]; head.writeUInt16LE(1, o + 4); head.writeUInt16LE(32, o + 6); head.writeUInt32LE(b.length, o + 8); head.writeUInt32LE(at, o + 12); at += b.length; });
  put('favicon.ico', Buffer.concat([head, ...parts]));
}
if (need('assets/images/og-vaultix.jpg')) { await show(ogHtml); await shoot('assets/images/og-vaultix.jpg', 'jpeg', 86, 1); made++; }
for (const [slug, scene] of Object.entries(SCENES)) {
  if (!need(`assets/covers/${slug}.jpg`)) continue;
  await show(`${base}${bg}<div class="scene">${scene}</div>`);
  await shoot(`assets/covers/${slug}.jpg`, 'jpeg', 84, 1);
  await shoot(`assets/covers/${slug}-1200.webp`, 'webp', 80, 1);
  await shoot(`assets/covers/${slug}-640.webp`, 'webp', 80, 640 / 1200);
  made++;
}
await send('Browser.close');
await new Promise((r) => { if (child.exitCode !== null) r(); else child.on('exit', r); });
try { rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch { /* The system clears its temp folder later. */ }
console.log(`Made ${made} images.`);
process.exit();
