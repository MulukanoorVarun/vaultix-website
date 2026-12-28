# Vaultix website

The website for the Vaultix password manager for Android: home, feature pages, password generator, blog, support and legal pages.

It is a static site for GitHub Pages. A small Node script turns Markdown into finished HTML. There are no packages to install, and nothing runs on a server.

## Make a change

You need Node 20 or newer.

1. Edit the source (see the table below).
2. Build: `node tools/build.mjs`
3. Check: `node tools/check-site.mjs`
4. Preview: `node tools/serve.mjs`, then open the address it prints. Set the `PORT` environment variable to use another port.
5. Commit the sources **and** the generated files. GitHub Pages serves what is in the repository.

Don't edit the generated HTML by hand. The next build replaces it.

| To change | Edit |
|---|---|
| Site address, email, Play Store switch, analytics and verification IDs | `tools/site.config.mjs` |
| Home page | `tools/home.mjs` |
| Feature pages | `tools/content/features/` |
| Articles | `tools/content/blog/` |
| Security, About, FAQ, Support, Privacy Policy, Terms | `tools/content/pages/` |
| Header, footer, metadata, structured data, download page | `tools/build.mjs` |
| Styles and scripts | `css/style.css`, `js/*.js` (not the `.min` files) |
| App screenshots | `tools/source/screens/`, then `node tools/images.mjs --all` |
| Article covers | `tools/scenes.mjs`, then `node tools/images.mjs` |

`images.mjs` needs Chrome or Edge. If it can't find one, set `CHROME_PATH`.

## What the build writes

All HTML pages, `sitemap.xml`, `robots.txt`, `feed.xml`, `site.webmanifest`, the `.min` files and `docs/keyword-map.csv`.

## Rules worth keeping

- **Keep `privacy-policy.html` and `terms-of-service.html` at these addresses.** The app and Play Console link to them.
- **Describe only what the app does.** Check the app's code before adding a security claim. `check-site.mjs` fails on several claims the app can't support.
- When the app's free limits, permissions or data use change, update the feature pages, FAQ, Security page and Privacy Policy together.
- Scripts are limited by a content security policy. A new external script or inline style won't work until the policy in `tools/build.mjs` allows it.

## More

- [Launch and SEO checklist](docs/launch-checklist.md)
- [Keyword research and content strategy](docs/seo-strategy.md)
- [Writing an article](docs/writing-articles.md)

The fonts are Plus Jakarta Sans and JetBrains Mono. Their licences are in `assets/fonts/`.
