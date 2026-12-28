// Turns tools/content into the static pages that GitHub Pages serves.
// Run: node tools/build.mjs   (no packages to install)
import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync } from 'node:fs';
import { createHash, createCipheriv, randomBytes } from 'node:crypto';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import cfg from './site.config.mjs';
import { ICON } from './icons.mjs';
import { dial } from './dial.mjs';
import { homeMeta, homeHtml } from './home.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const read = (p) => readFileSync(join(root, p), 'utf8').replace(/\r\n/g, '\n');
const write = (p, s) => { mkdirSync(dirname(join(root, p)), { recursive: true }); writeFileSync(join(root, p), s); };
const esc = (s) => s.replace(/&(?!(?:[a-z]+|#\d+);)/gi, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const typo = (s) => s.replace(/(^|[\s(\[>])"/g, '$1“').replace(/"/g, '”').replace(/'/g, '’');
const abs = (p) => cfg.siteUrl + p;
const fileOf = (p) => (p === '' || p.endsWith('/') ? `${p}index.html` : p);
const niceDate = (d) => new Date(`${d}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const list = (s) => (s || '').split(',').map((x) => x.trim()).filter(Boolean);
const live = cfg.playStoreLive;
const PLAY = `https://play.google.com/store/apps/details?id=${cfg.playPackage}`;

// ---------- assets ----------
const minCss = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{};,])\s*/g, '$1').replace(/:\s+/g, ':').replace(/;}/g, '}').trim();
const minJs = (s) => s.split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('//')).join('\n');
const asset = (out, content) => { write(out, content); return `${out}?v=${createHash('sha256').update(content).digest('hex').slice(0, 8)}`; };
const CSS = asset('css/site.min.css', minCss(read('css/style.css')));
const JS = Object.fromEntries(['main', 'home', 'generator', 'blog', 'analytics'].map((n) => [n, asset(`js/${n}.min.js`, minJs(read(`js/${n}.js`)))]));

// ---------- content ----------
function load(rel, path) {
  const raw = read(`tools/content/${rel}`);
  const cut = raw.indexOf('\n\n');
  const meta = Object.fromEntries(raw.slice(0, cut).split('\n').map((l) => { const i = l.indexOf(':'); return [l.slice(0, i).trim(), l.slice(i + 1).trim()]; }));
  return { ...meta, body: raw.slice(cut + 2), path };
}
const slugs = (dir) => readdirSync(join(here, 'content', dir)).filter((f) => f.endsWith('.md')).map((f) => f.replace('.md', ''));
const FEATURE_ORDER = ['password-manager', 'autofill', 'authenticator', 'security-center', 'offline-password-manager', 'backup-and-import', 'digital-wallet', 'document-vault', 'secure-notes', 'private-photo-vault', 'voice-assistant'];
const features = [...FEATURE_ORDER, ...slugs('features').filter((s) => !FEATURE_ORDER.includes(s))].map((s) => ({ ...load(`features/${s}.md`, `features/${s}/`), slug: s }));
const generator = { slug: 'password-generator', path: 'password-generator/', name: 'Password generator', icon: 'dice', card: 'Make a strong random password in the app, or here in your browser.', updated: '2026-12-28',
  title: 'Free Strong Password Generator | Vaultix', description: 'Make a strong random password in your browser. Choose the length and characters, see the strength and copy it. Nothing is sent or saved.' };
const CATEGORIES = [['basics', 'Password basics'], ['accounts', 'Account safety'], ['choosing', 'Choosing a manager']];
const catName = Object.fromEntries(CATEGORIES);
const posts = slugs('blog').map((s) => ({ ...load(`blog/${s}.md`, `blog/${s}/`), slug: s }))
  .filter((p) => { if (!catName[p.category]) throw new Error(`${p.slug}: unknown category "${p.category}"`); return p.status !== 'draft'; });
const POST_ORDER = ['what-is-a-password-manager', 'how-to-create-strong-passwords', 'why-reusing-passwords-is-dangerous', 'how-to-protect-your-accounts', 'managing-multiple-passwords', 'why-use-a-password-manager', 'password-manager-vs-browser', 'how-to-choose-a-password-manager', 'what-makes-a-password-vault-secure', 'improve-online-privacy'];
const rank = (p) => { const i = POST_ORDER.indexOf(p.slug); return i < 0 ? 99 : i; };
posts.sort((a, b) => b.published.localeCompare(a.published) || rank(a) - rank(b));
const bySlug = Object.fromEntries([...features, generator, ...posts].map((p) => [p.slug, p]));
const pick = (s) => list(s).filter((x) => !(existsSync(join(here, `content/blog/${x}.md`)) && !bySlug[x])).map((x) => bySlug[x] || (() => { throw new Error(`Unknown page: ${x}`); })());

// ---------- pieces ----------
const playUrl = (campaign) => `${PLAY}&referrer=${encodeURIComponent(`utm_source=vaultix-website&utm_medium=website&utm_campaign=${campaign}`)}`;
const ctaFor = (r) => (campaign, cls = 'btn btn-main') => (live
  ? `<a class="${cls}" href="${esc(playUrl(campaign))}" data-cta="${campaign}" rel="noopener">Get it on Google Play</a>`
  : `<a class="${cls}" href="${r}download/" data-cta="${campaign}">Get Vaultix for Android</a>`);
const shot = (r, name, alt, loading = 'lazy', sizes = '(max-width: 640px) 62vw, 272px', cls = 'phone', main = false) => `<img class="${cls}" src="${r}assets/screens/${name}-544.webp" srcset="${r}assets/screens/${name}-272.webp 272w, ${r}assets/screens/${name}-544.webp 544w" sizes="${sizes}" width="544" height="1117" alt="${esc(alt)}"${loading === 'lazy' ? ' loading="lazy"' : ''}${main ? ' fetchpriority="high"' : ''} decoding="async">`;
const plain = (b) => b.split(':::sources')[0].replace(/^[|#:].*$/gm, '').replace(/[*_`]/g, '');
const minutes = (p) => Math.max(2, Math.round(p.body.split(':::sources')[0].split(/\s+/).length / 200));
const cover = (r, p, loading, sizes) => `<img class="cover" src="${r}assets/covers/${p.slug}-640.webp" srcset="${r}assets/covers/${p.slug}-640.webp 640w, ${r}assets/covers/${p.slug}-1200.webp 1200w" sizes="${sizes}" width="1200" height="630" alt="${esc(p.coverAlt)}"${loading === 'lazy' ? ' loading="lazy"' : ' fetchpriority="high"'} decoding="async">`;
const postCard = (r, p, h = 'h3') => `<article class="post" data-category="${p.category}" data-search="${esc(`${p.h1} ${p.card} ${p.tags}`.toLowerCase())}">${cover(r, p, 'lazy', '(max-width: 700px) 92vw, 360px')}<p class="meta">${catName[p.category]} · ${minutes(p)} min read</p><${h}><a href="${r}${p.path}">${typo(esc(p.h1))}</a></${h}><p>${typo(esc(p.card))}</p></article>`;
const websitePrivacy = `This website is hosted by GitHub Pages, and GitHub may log visitors' IP addresses for security. Your light or dark theme choice is saved in your browser. The password generator and the encryption demo run in your browser, and what you type isn't sent or saved.\n\n${cfg.ga4MeasurementId
  ? "If you accept analytics, we use Google Analytics to see which pages are visited and which buttons are used. It sets cookies and sends usage data to Google. It doesn't load if you decline. To change your mind, clear this site's data in your browser."
  : "The website doesn't use analytics or advertising cookies."}`;

// ---------- small markdown ----------
function inline(s, r) {
  const codes = [];
  return typo(s.replace(/`([^`]+)`/g, (_, c) => `\u0001${codes.push(c) - 1}\u0001`).replace(/&(?!\w+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'))
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => `<a href="${u.startsWith('~') ? (r + u.slice(1)).replace(/^$/, './') : u}"${/^https?:/.test(u) ? ' rel="noopener"' : ''}>${t}</a>`)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/ \[(\d+)\]/g, (_, n) => `<sup><a href="#source-${n}" aria-label="Source ${n}">${n}</a></sup>`)
    .replace(/\u0001(\d+)\u0001/g, (_, n) => `<code>${esc(codes[n])}</code>`);
}
const idOf = (s) => s.toLowerCase().replace(/['"]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
function render(body, r) {
  const toc = [], faqs = [], out = [];
  const il = (s) => inline(s, r);
  const lines = body.replace('{{website_privacy}}', websitePrivacy).split('\n');
  const special = (l) => /^(#{2,3} |- |\d+\. |\||:::|\? )/.test(l);
  let i = 0;
  const para = () => { const b = []; while (i < lines.length && lines[i].trim() && !special(lines[i])) b.push(lines[i++].trim()); return b.join(' '); };
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) { i++; continue; }
    if (l.startsWith(':::')) {
      const kind = l.slice(3).trim(); i++;
      if (kind === 'contact') { out.push(`<div class="contact">${ICON.mail}<div><h2 id="contact">Email us</h2><p><a href="mailto:${cfg.email}?subject=Vaultix%20support">${cfg.email}</a></p></div></div>`); continue; }
      const inner = [];
      while (i < lines.length && lines[i] !== ':::') inner.push(lines[i++]);
      i++;
      if (kind === 'note' || kind === 'warn') out.push(`<div class="callout ${kind}">${render(inner.join('\n'), r).html}</div>`);
      else if (kind === 'sources') out.push(`<section class="sources" aria-labelledby="sources"><h2 id="sources">Sources</h2><ol>${inner.filter(Boolean).map((x, n) => { const [t, u] = x.split(' | '); return `<li id="source-${n + 1}"><a href="${esc(u)}" rel="noopener">${esc(t)}</a></li>`; }).join('')}</ol></section>`);
      else throw new Error(`Unknown block :::${kind}`);
      continue;
    }
    const h = l.match(/^(#{2,3}) (.+?)(?: \{#([\w-]+)\})?$/);
    if (h) { const id = h[3] || idOf(h[2]); if (h[1] === '##') toc.push([id, h[2]]); out.push(`<h${h[1].length} id="${id}">${il(h[2])}</h${h[1].length}>`); i++; continue; }
    if (l.startsWith('? ')) {
      const items = [];
      while (i < lines.length && (lines[i].startsWith('? ') || !lines[i].trim())) {
        if (!lines[i].trim()) { i++; continue; }
        const q = lines[i++].slice(2), a = para();
        faqs.push([q, a]); items.push(`<details><summary>${il(q)}</summary><p>${il(a)}</p></details>`);
      }
      out.push(`<div class="faq-list">${items.join('')}</div>`); continue;
    }
    if (l.startsWith('|')) {
      const rows = []; while (lines[i]?.startsWith('|')) rows.push(lines[i++].split('|').slice(1, -1).map((c) => c.trim()));
      out.push(`<div class="table-wrap" tabindex="0" role="group" aria-label="Table, scroll sideways if needed"><table><thead><tr>${rows[0].map((c) => (c ? `<th scope="col">${il(c)}</th>` : '<td></td>')).join('')}</tr></thead><tbody>${rows.slice(2).map((x) => `<tr>${x.map((c) => `<td>${il(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`); continue;
    }
    const li = [[/^- /, 'ul'], [/^\d+\. /, 'ol']].find(([re]) => re.test(l));
    if (li) { const it = []; while (li[0].test(lines[i] || '')) it.push(`<li>${il(lines[i++].replace(li[0], ''))}</li>`); out.push(`<${li[1]}>${it.join('')}</${li[1]}>`); continue; }
    out.push(`<p>${il(para())}</p>`);
  }
  return { html: out.join('\n'), toc, faqs };
}

// ---------- structured data ----------
const ORG = { '@type': 'Organization', '@id': `${cfg.siteUrl}#organization`, name: 'Vaultix', url: cfg.siteUrl, logo: { '@type': 'ImageObject', url: abs('assets/icons/icon-512.png'), width: 512, height: 512 }, email: cfg.email, founder: { '@type': 'Person', name: 'Varun Mulukanoor' }, ...(live ? { sameAs: [PLAY] } : {}) };
const SITE = { '@type': 'WebSite', '@id': `${cfg.siteUrl}#website`, url: cfg.siteUrl, name: 'Vaultix', alternateName: cfg.appName, inLanguage: 'en', publisher: { '@id': ORG['@id'] } };
const APP = { '@type': 'SoftwareApplication', '@id': `${cfg.siteUrl}#app`, name: cfg.appName, applicationCategory: 'SecurityApplication', operatingSystem: 'Android 7.0 or later', url: cfg.siteUrl, description: homeMeta.description, image: abs('assets/icons/icon-512.png'), screenshot: ['home', 'vault', 'authenticator', 'generator', 'documents', 'notes'].map((s) => abs(`assets/screens/${s}-544.webp`)), featureList: [...features, generator].map((f) => f.name), publisher: { '@id': ORG['@id'] }, ...(live ? { installUrl: PLAY, offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR', url: PLAY } } : {}) };
const crumbsLd = (trail) => ({ '@type': 'BreadcrumbList', itemListElement: trail.map(([name, p], n) => ({ '@type': 'ListItem', position: n + 1, name, item: abs(p) })) });
const webPage = (p, type = 'WebPage', extra = {}) => ({ '@type': type, '@id': `${abs(p.path)}#webpage`, url: abs(p.path), name: p.title, description: p.description, inLanguage: 'en', isPartOf: { '@id': SITE['@id'] }, publisher: { '@id': ORG['@id'] }, dateModified: p.updated, ...extra });
const strip = (s) => typo(s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*`]/g, ''));

// ---------- layout ----------
const NAV = [['Features', 'features/'], ['Security', 'security/'], ['Password generator', 'password-generator/'], ['Blog', 'blog/'], ['Help', 'faq/']];
const themeScript = "(function(d){d.classList.add('js');try{var t=localStorage.getItem('vaultix_theme');if(t)d.setAttribute('data-theme',t)}catch(e){}})(document.documentElement)";
const ga = cfg.ga4MeasurementId;
const csp = [
  "default-src 'none'", `script-src 'self' 'sha256-${createHash('sha256').update(themeScript).digest('base64')}'${ga ? ' https://www.googletagmanager.com' : ''}`,
  "style-src 'self'", `img-src 'self' data:${ga ? ' https://*.google-analytics.com https://www.googletagmanager.com' : ''}`, "font-src 'self'",
  `connect-src ${ga ? "'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com" : "'none'"}`, "manifest-src 'self'", "base-uri 'self'", "form-action 'none'",
].join('; ');
const written = [];
function page(p, main, { graph = [], scripts = [], ogType = 'website', image = 'assets/images/og-vaultix.jpg', imageAlt = 'Vaultix, the password manager that stays on your phone' } = {}) {
  const file = fileOf(p.path);
  const notFound = p.path === '404.html';
  const r = notFound ? new URL(cfg.siteUrl).pathname : '../'.repeat(file.split('/').length - 1);
  const home = r || './';
  const campaign = p.path.replace('.html', '').replace(/\/$/, '').replace(/\//g, '-') || 'home';
  const cta = ctaFor(r);
  const nav = NAV.map(([t, u]) => `<a href="${r}${u}"${p.path === u ? ' aria-current="page"' : p.path.startsWith(u) ? ' class="here"' : ''}>${t}</a>`).join('');
  const verify = (cfg.googleSiteVerification ? `\n<meta name="google-site-verification" content="${esc(cfg.googleSiteVerification)}">` : '') + (cfg.bingSiteVerification ? `\n<meta name="msvalidate.01" content="${esc(cfg.bingSiteVerification)}">` : '');
  const brand = `<a href="${home}" class="brand"><img src="${r}assets/icons/logo-96.webp" width="36" height="36" alt="">Vaultix</a>`;
  const col = (t, items) => `<div><h2>${t}</h2><ul>${items.map(([n, u]) => `<li><a href="${r}${u}">${n}</a></li>`).join('')}</ul></div>`;
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${csp}">
<title>${esc(p.title)}</title>
${notFound ? '<meta name="robots" content="noindex">' : `<meta name="description" content="${esc(p.description)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${abs(p.path)}">${verify}
<meta property="og:site_name" content="Vaultix">
<meta property="og:type" content="${ogType}">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${abs(p.path)}">
<meta property="og:image" content="${abs(image)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(imageAlt)}">
<meta property="og:locale" content="en_US">${ogType === 'article' ? `\n<meta property="article:published_time" content="${p.published}">\n<meta property="article:modified_time" content="${p.updated}">\n<meta property="article:section" content="${catName[p.category]}">${list(p.tags).map((t) => `\n<meta property="article:tag" content="${esc(t)}">`).join('')}` : ''}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(p.title)}">
<meta name="twitter:description" content="${esc(p.description)}">
<meta name="twitter:image" content="${abs(image)}">
<meta name="twitter:image:alt" content="${esc(imageAlt)}">`}
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="theme-color" content="#0B1022">
<meta name="color-scheme" content="light dark">
<link rel="icon" href="${r}favicon.ico" sizes="32x32 48x48">
<link rel="icon" type="image/png" sizes="192x192" href="${r}assets/icons/icon-192.png">
<link rel="apple-touch-icon" href="${r}assets/icons/icon-180.png">
<link rel="manifest" href="${r}site.webmanifest">
<link rel="alternate" type="application/rss+xml" title="Vaultix blog" href="${r}feed.xml">
<script>${themeScript}</script>
<link rel="preload" href="${r}assets/fonts/plus-jakarta-sans.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${r}${CSS}">
${graph.length ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>\n` : ''}</head>
<body data-page="${campaign}">
<a class="skip" href="#main">Skip to content</a>
<header class="top night">
<div class="container top-in">${brand}
<nav class="nav" aria-label="Main">${nav}</nav>
<button class="icon-btn" id="theme" type="button" aria-label="Switch between light and dark theme" hidden><span class="to-light">${ICON.sun}</span><span class="to-dark">${ICON.moon}</span></button>
${cta(`${campaign}-top`, 'btn btn-main btn-sm top-cta')}
<details class="drawer"><summary class="icon-btn" aria-label="Menu">${ICON.menu}</summary><nav aria-label="Menu">${nav}<a href="${r}about/">About</a><a href="${r}support/">Support</a>${cta(`${campaign}-menu`)}</nav></details>
</div>
</header>
<main id="main">
${main(r, campaign, cta)}
</main>
<footer class="foot night">
<div class="container">
<div class="foot-grid"><div>${brand}<p>A password manager for Android that keeps your vault on your phone.</p></div>
${col('Features', features.map((f) => [f.name, f.path]))}
${col('Learn', [['Free password generator', 'password-generator/'], ...CATEGORIES.map(([id, n]) => [n, `blog/#${id}`]), ['Questions and answers', 'faq/']])}
${col('Vaultix', [['About', 'about/'], ['Security', 'security/'], ['Download', 'download/'], ['Support', 'support/'], ['Privacy Policy', 'privacy-policy.html'], ['Terms and Conditions', 'terms-of-service.html']])}</div>
<p class="foot-end">© ${new Date().getUTCFullYear()} Vaultix. Google Play and Android are trademarks of Google LLC.</p>
</div>
</footer>
<div class="toast" id="toast" role="status" aria-live="polite"></div>
${['main', ...scripts, ...(ga ? ['analytics'] : [])].map((s) => `<script src="${r}${JS[s]}" defer${s === 'analytics' ? ` data-ga="${esc(ga)}"` : ''}></script>`).join('\n')}
</body>
</html>
`;
  write(file, html);
  if (!notFound) written.push({ ...p, image });
}
const crumbs = (r, trail) => `<nav class="crumbs" aria-label="Breadcrumb"><ol>${trail.map(([t, u], n) => (n === trail.length - 1 ? `<li aria-current="page">${typo(esc(t))}</li>` : `<li><a href="${(r + u) || './'}">${esc(t)}</a></li>`)).join('')}</ol></nav>`;
const head = (r, trail, h1, lede, extra = '') => `<header class="page-head night"><div class="container">${crumbs(r, trail)}<h1>${typo(esc(h1))}</h1><p class="lede">${inline(lede, r)}</p>${extra}</div></header>`;
const closing = (cta, campaign, title = 'Move your passwords somewhere that locks', text = 'Start with your email, your bank and the login you always forget.') => `<section class="closing night"><div class="container"><h2>${title}</h2><p>${text}</p>${cta(`${campaign}-end`)}</div></section>`;
const tocHtml = (toc) => `<nav class="toc" aria-labelledby="toc-title"><h2 id="toc-title">On this page</h2><ul>${toc.map(([id, t]) => `<li><a href="#${id}">${typo(esc(t))}</a></li>`).join('')}</ul></nav>`;
const today = [...features, generator, ...posts].map((p) => p.updated).sort().at(-1);
const HOME = ['Home', ''];

// ---------- home ----------
{
  // A real AES-256-GCM result, so the demo shows something true before the script runs.
  const text = 'monsoon-tea-47', iv = randomBytes(12), k = createCipheriv('aes-256-gcm', createHash('sha256').update('demo').digest(), createHash('sha256').update('demo nonce').digest().subarray(0, 12));
  iv.set(createHash('sha256').update('demo nonce').digest().subarray(0, 12));
  const enc = Buffer.concat([k.update(text, 'utf8'), k.final()]);
  const hex = (b) => b.toString('hex').replace(/(.{4})(?=.)/g, '$1 ');
  const sealed = { text, nonce: hex(iv), tag: hex(k.getAuthTag()), data: hex(enc) };
  const p = { path: '', ...homeMeta };
  const shown = ['password-manager', 'autofill', 'security-center', 'document-vault', 'digital-wallet'];
  page(p, (r, c, cta) => homeHtml({ r, c, ICON, shot, cta, dial, sealed, live, features: features.filter((f) => !shown.includes(f.slug)), blogCards: posts.slice(0, 3).map((x) => postCard(r, x)).join('') }) + closing(cta, c),
    { graph: [ORG, SITE, webPage(p, 'WebPage', { about: { '@id': APP['@id'] } }), APP], scripts: ['home'] });
}

// ---------- features ----------
{
  const p = { path: 'features/', title: 'Vaultix Features: Passwords, 2FA, Wallet & More', description: 'Everything in Vaultix: password manager, autofill, two-factor codes, leak check, card wallet, document vault, secure notes and private photos.', updated: today };
  const trail = [HOME, ['Features', p.path]];
  const by = (s) => s.map((x) => bySlug[x]);
  const groups = [['Passwords and sign-in', by(['password-manager', 'autofill', 'authenticator', 'password-generator', 'security-center'])], ['Everything else that’s private', by(['digital-wallet', 'document-vault', 'secure-notes', 'private-photo-vault'])], ['How it works for you', by(['offline-password-manager', 'backup-and-import', 'voice-assistant'])]];
  page(p, (r, c, cta) => head(r, trail, 'What Vaultix can do', 'Each page says what a feature does, what the free plan includes and where its limits are.') + `<div class="section"><div class="container groups">${groups.map(([t, fs]) => `<section><h2>${t}</h2><ul class="index">${fs.map((f) => `<li><a href="${r}${f.path}">${ICON[f.icon]}<span><strong>${f.name}</strong>${typo(f.card)}</span></a></li>`).join('')}</ul></section>`).join('')}</div></div>` + closing(cta, c), { graph: [webPage(p, 'CollectionPage'), crumbsLd(trail)] });
}
for (const f of features) {
  const trail = [HOME, ['Features', 'features/'], [f.name, f.path]];
  page(f, (r, c, cta) => {
    const { html } = render(f.body, r);
    const facts = f.facts.split(';').map((x) => x.split('=').map((y) => y.trim()));
    return head(r, trail, f.h1, f.lede, `<div class="actions">${cta(`${c}-hero`)}</div>`) + `<div class="section"><div class="container split"><article class="prose">${html}</article><aside class="side"><section class="facts" aria-labelledby="facts"><h2 id="facts">At a glance</h2><dl>${facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></section>${f.shot ? `<figure>${shot(r, f.shot, f.shotAlt)}<figcaption>A screen from Vaultix, with sample data</figcaption></figure>` : ''}<section><h2>Related</h2><ul class="plain">${pick(f.related).map((x) => `<li><a href="${r}${x.path}">${x.name}</a></li>`).join('')}</ul></section></aside></div></div>` + closing(cta, c);
  }, { graph: [webPage(f, 'WebPage', { about: { '@id': APP['@id'] } }), crumbsLd(trail)] });
}

// ---------- password generator ----------
{
  const p = generator, trail = [HOME, ['Password generator', p.path]];
  const opt = (id, label, on = true) => `<label class="check"><input type="checkbox" id="${id}"${on ? ' checked' : ''}><span>${label}</span></label>`;
  const body = `## How long should it be?

Use 16 characters or more. CISA recommends [at least 16 random characters](https://www.cisa.gov/secure-our-world/use-strong-passwords) and a different password for every account. If a site won't accept that many, use the most it allows.

## What the strength number means

Strength is measured in bits. Each extra bit doubles the number of guesses an attacker needs. For a password made at random, it depends only on the length and on how many kinds of characters are in the mix.

| Bits | Rating here and in the app |
|---|---|
| Under 40 | Weak |
| 40 to 59 | Fair |
| 60 to 79 | Good |
| 80 or more | Strong |

This works because the password is random. A password that you make up yourself can score well on paper and still be easy to guess.

## Is it safe to make a password on a website?

It's a fair thing to ask. This page uses your browser's secure random source and has no code that sends the password anywhere.${ga ? '' : " The page's security policy also blocks it from making data connections."} You can load the page, switch off your internet and use it offline. If you'd still rather not, use the generator in your password manager.

After you copy a password, it stays on your clipboard until you copy something else. A website can't clear it safely for you.

## Generate and save in one step

A strong password is only useful if you don't have to remember it. In Vaultix, the same options appear while you add a login, and the new password is saved in [your encrypted vault](~features/password-manager/). Copied passwords are cleared from the clipboard after 30 seconds.

Need one that you can remember? Our guide to [creating strong passwords](~blog/how-to-create-strong-passwords/) explains random-word passphrases.`;
  page(p, (r, c, cta) => head(r, trail, 'Strong password generator', 'Random passwords, made in your browser. Nothing is sent or saved.') + `<div class="section"><div class="container"><section class="maker" aria-label="Password generator"><output class="made" id="made" aria-live="polite">Turn on JavaScript to use the generator</output><div class="meter"><div class="track"><i id="fill"></i></div><p><strong id="rating"></strong> <span id="bits"></span></p></div><div class="actions"><button class="btn btn-main" id="copy" type="button">${ICON.copy} Copy password</button><button class="btn btn-soft" id="again" type="button">${ICON.refresh} Make another</button></div><div class="options"><label class="range"><span>Length <b id="len-out">16</b></span><input type="range" id="len" min="8" max="64" value="16"></label><fieldset><legend>Include</legend>${opt('upper', 'Capital letters')}${opt('lower', 'Small letters')}${opt('digits', 'Numbers')}${opt('symbols', 'Symbols')}${opt('clear', 'Skip look-alikes such as 1, l and O', false)}</fieldset></div></section><article class="prose">${render(body, r).html}</article></div></div>` + closing(cta, c),
    { graph: [webPage(p), crumbsLd(trail), { '@type': 'WebApplication', name: 'Vaultix password generator', url: abs(p.path), applicationCategory: 'SecurityApplication', operatingSystem: 'Any', browserRequirements: 'Requires JavaScript', offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' }, publisher: { '@id': ORG['@id'] } }], scripts: ['generator'] });
}

// ---------- blog ----------
{
  const p = { path: 'blog/', title: 'Password & Online Security Blog | Vaultix', description: 'Plain-language guides to passwords, two-step sign-in, privacy and choosing a password manager, checked against NIST, CISA, OWASP and NCSC sources.', updated: today };
  const trail = [HOME, ['Blog', p.path]];
  page(p, (r, c, cta) => head(r, trail, 'Passwords and privacy, explained', 'Practical guides for people who don’t work in IT. We link to our sources.') + `<div class="section"><div class="container"><div class="filter" id="filter" hidden><label class="field"><span>Search articles</span><input type="search" id="q" autocomplete="off"></label><div class="pills" role="group" aria-label="Topic"><button type="button" data-filter="" aria-pressed="true">All</button>${CATEGORIES.map(([id, n]) => `<button type="button" data-filter="${id}" aria-pressed="false">${n}</button>`).join('')}</div></div><p id="none" role="status" hidden>No articles match. Try a shorter word.</p>${CATEGORIES.map(([id, n]) => `<section class="topic" id="${id}"><h2>${n}</h2><div class="posts">${posts.filter((x) => x.category === id).map((x) => postCard(r, x)).join('')}</div></section>`).join('')}</div></div>` + closing(cta, c),
    { graph: [webPage(p, 'CollectionPage'), crumbsLd(trail), { '@type': 'Blog', '@id': `${abs(p.path)}#blog`, name: 'Vaultix blog', url: abs(p.path), publisher: { '@id': ORG['@id'] }, blogPost: posts.map((x) => ({ '@id': `${abs(x.path)}#article` })) }], scripts: ['blog'] });
}
for (const g of posts) {
  const trail = [HOME, ['Blog', 'blog/'], [g.h1, g.path]];
  const image = `assets/covers/${g.slug}.jpg`;
  if (!existsSync(join(root, image))) throw new Error(`${g.slug} has no cover. Add a scene in tools/scenes.mjs and run node tools/images.mjs`);
  const share = encodeURIComponent(abs(g.path)), text = encodeURIComponent(g.h1);
  page(g, (r, c, cta) => {
    const { html, toc } = render(g.body, r);
    return head(r, trail, g.h1, g.lede, `<p class="meta">By the <a href="${r}about/">Vaultix team</a> · <time datetime="${g.published}">${niceDate(g.published)}</time>${g.updated !== g.published ? ` · Updated <time datetime="${g.updated}">${niceDate(g.updated)}</time>` : ''} · ${minutes(g)} min read</p>`) + `<div class="section article"><div class="container split"><article class="prose">${cover(r, g, 'eager', '(max-width: 900px) 92vw, 720px')}
${html}
<p class="tags"><span>Topics:</span> <a href="${r}blog/#${g.category}">${catName[g.category]}</a>, ${list(g.tags).map(esc).join(', ')}</p><p class="share"><span>Share:</span> <a href="https://wa.me/?text=${text}%20${share}" rel="noopener">WhatsApp</a> <a href="https://www.linkedin.com/sharing/share-offsite/?url=${share}" rel="noopener">LinkedIn</a> <a href="https://twitter.com/intent/tweet?url=${share}&amp;text=${text}" rel="noopener">X</a> <button type="button" class="linkish" data-copy="${abs(g.path)}" hidden>Copy link</button></p></article><aside class="side">${tocHtml(toc)}<section><h2>In Vaultix</h2><ul class="plain">${pick(g.features).map((x) => `<li><a href="${r}${x.path}">${x.name}</a></li>`).join('')}</ul></section></aside></div><div class="container"><h2 class="wide-title">Read next</h2><div class="posts">${pick(g.related).map((x) => postCard(r, x)).join('')}</div></div></div>` + closing(cta, c);
  }, { ogType: 'article', image, imageAlt: g.coverAlt, graph: [{ '@type': 'BlogPosting', '@id': `${abs(g.path)}#article`, mainEntityOfPage: abs(g.path), headline: g.h1, description: g.description, image: { '@type': 'ImageObject', url: abs(image), width: 1200, height: 630 }, datePublished: g.published, dateModified: g.updated, author: { '@type': 'Organization', name: 'Vaultix', url: abs('about/') }, publisher: ORG, articleSection: catName[g.category], keywords: list(g.tags), wordCount: plain(g.body).split(/\s+/).length, inLanguage: 'en', isPartOf: { '@id': `${abs('blog/')}#blog` } }, crumbsLd(trail)] });
}

// ---------- other pages ----------
const NAMES = { security: 'Security', about: 'About', faq: 'Questions', support: 'Support', 'privacy-policy': 'Privacy Policy', 'terms-of-service': 'Terms and Conditions' };
for (const [slug, name] of Object.entries(NAMES)) {
  const legal = slug.includes('-');
  const p = load(`pages/${slug}.md`, legal ? `${slug}.html` : `${slug}/`);
  const trail = [HOME, [name, p.path]];
  const { faqs } = render(p.body, '');
  const graph = [webPage(p, { about: 'AboutPage', support: 'ContactPage', faq: 'FAQPage' }[slug] || 'WebPage', slug === 'faq' ? { mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: strip(q), acceptedAnswer: { '@type': 'Answer', text: strip(a) } })) } : {}), crumbsLd(trail), ...(slug === 'about' ? [ORG] : [])];
  page(p, (r, c, cta) => {
    const { html, toc } = render(p.body, r);
    return head(r, trail, p.h1, p.lede, legal ? `<p class="meta">In effect from <time datetime="${p.effective}">${niceDate(p.effective)}</time></p>` : '') + `<div class="section"><div class="container split"><article class="prose">${html}</article><aside class="side">${tocHtml(toc)}</aside></div></div>` + (legal || slug === 'support' ? '' : closing(cta, c));
  }, { graph });
}

// ---------- download ----------
{
  const p = { path: 'download/', title: 'Download Vaultix for Android', description: `Get the Vaultix password manager for Android 7.0 and newer. ${live ? 'Free on Google Play. ' : ''}See what you need, what it asks permission for and how to set it up safely.`, updated: today };
  const trail = [HOME, ['Download', p.path]];
  const body = `## What you need

- A phone with Android 7.0 or newer. Autofill needs Android 8.0 or newer.
- A screen lock. Vaultix uses it, or your fingerprint or face, to open the vault.
- A Google account, only if you want a Drive backup.

There is no iPhone, desktop or browser version. Get Vaultix only from Google Play. We don't offer APK files, and a site that does isn't ours.

## Your first ten minutes

1. **Strengthen your screen lock.** Use at least six digits. It protects the vault as well.
2. **Create your vault.** There is no sign-up form.
3. **Import your passwords** from Chrome or another manager, then delete the CSV file. [How to import](~features/backup-and-import/).
4. **Turn on autofill** in Settings.
5. **Make a Google Drive backup** with your own passphrase of five random words. Write the passphrase on paper and keep it at home.
6. **Replace your email password** with a generated one.

:::warn
Do step 5 before you delete passwords from anywhere else. Without a backup, a lost phone means a lost vault.
:::

## What it asks permission for

Nothing is needed up front. The camera is for QR codes and scans, the photo permission is for the private gallery and the microphone is for voice commands. You can say no to any of them and still use your passwords. The [privacy policy](~privacy-policy.html#permissions) lists them all.`;
  const box = (cta, c) => (live
    ? `<div class="actions">${cta(`${c}-hero`)}</div><p class="fine">Free, with ads. Pro is optional.</p>`
    : `<div class="soon"><h2>Not on Google Play just yet</h2><p>The public store page isn’t open. Email us and we’ll tell you when it is. We’ll use your address only for that.</p><a class="btn btn-main" href="mailto:${cfg.email}?subject=Tell%20me%20when%20Vaultix%20is%20out" data-cta="${c}-notify">${ICON.mail} Email me when it’s ready</a></div>`);
  page(p, (r, c, cta) => head(r, trail, 'Get Vaultix for Android', 'What you need, and how to set it up so that you never lose a password.', box(cta, c)) + `<div class="section"><div class="container split"><article class="prose">${render(body, r).html}</article><aside class="side"><figure>${shot(r, 'import', 'The Vaultix import screen listing browsers and password managers')}<figcaption>A screen from Vaultix, with sample data</figcaption></figure></aside></div></div>`,
    { graph: [webPage(p, 'WebPage', { about: { '@id': APP['@id'] } }), crumbsLd(trail), APP] });
}

// ---------- 404 ----------
page({ path: '404.html', title: 'Page not found | Vaultix' }, (r) => `<section class="lost night"><div class="container">${dial()}<h1>This page isn’t in the vault</h1><p class="lede">The link may be old or mistyped. Try one of these.</p><p class="links"><a href="${r}">Home</a><a href="${r}features/">Features</a><a href="${r}blog/">Blog</a><a href="${r}support/">Support</a></p></div></section>`);

// ---------- search engine files ----------
const xml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${written.map((p) => `<url><loc>${abs(p.path)}</loc><lastmod>${p.updated}</lastmod>${p.coverAlt ? `<image:image><image:loc>${abs(p.image)}</image:loc></image:image>` : ''}</url>`).join('\n')}\n</urlset>\n`);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${abs('sitemap.xml')}\n`);
write('feed.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Vaultix blog</title><link>${abs('blog/')}</link><description>Plain-language guides to passwords and online security.</description><language>en</language><atom:link href="${abs('feed.xml')}" rel="self" type="application/rss+xml"/>\n${posts.map((p) => `<item><title>${xml(p.h1)}</title><link>${abs(p.path)}</link><guid>${abs(p.path)}</guid><pubDate>${new Date(`${p.published}T00:00:00Z`).toUTCString()}</pubDate><description>${xml(p.description)}</description></item>`).join('\n')}\n</channel></rss>\n`);
write('site.webmanifest', JSON.stringify({ name: 'Vaultix', short_name: 'Vaultix', start_url: './', scope: './', display: 'browser', background_color: '#0B1022', theme_color: '#0B1022', icons: [192, 512].map((s) => ({ src: `assets/icons/icon-${s}.png`, sizes: `${s}x${s}`, type: 'image/png' })) }, null, 2) + '\n');
const csv = (s) => `"${(s || '').replace(/"/g, '""')}"`;
write('docs/keyword-map.csv', `page,primary keyword,title,description\n${written.map((p) => [abs(p.path), p.keyword || ({ '': 'Vaultix password manager', 'features/': 'password manager features', 'password-generator/': 'strong password generator', 'blog/': 'password security blog', 'download/': 'download Vaultix' })[p.path], p.title, p.description].map(csv).join(',')).join('\n')}\n`);
console.log(`Built ${written.length} pages. Google Play buttons: ${live ? 'on' : 'off (download page instead)'}. Analytics: ${ga || 'off'}.`);
