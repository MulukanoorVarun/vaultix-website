# Vaultix — Official Website

The landing page, Privacy Policy and Terms & Conditions for the **Vaultix: Password Manager** Android app.

The site is plain HTML, CSS and JavaScript, with no build step and no dependencies, so it works on **GitHub Pages** as is. It lives beside the Flutter app and doesn't affect the app build in any way.

## Project structure

```text
vaultix-website/
├── index.html              Landing page
├── privacy-policy.html     Privacy Policy
├── terms-of-service.html   Terms & Conditions
├── 404.html                "Page not found" page (GitHub Pages serves it automatically)
├── robots.txt, sitemap.xml Search engine files
├── .nojekyll               Tells GitHub Pages to serve files as they are
├── assets/
│   ├── logos/logo.png      App icon (favicon, header, footer)
│   ├── images/og-image.png Link preview image (the Play Store feature graphic)
│   └── screens/*.png       Phone screens cut from the Play Store screenshots
├── css/
│   ├── style.css           Design system and landing page
│   └── legal.css           Legal page layout
├── js/
│   ├── main.js             Header, mobile menu, scroll animations (every page)
│   ├── home.js             Landing page demos: 2FA chip, generator, leak check, showcase
│   └── legal.js            Table of contents highlight, back-to-top button
└── tools/check-site.mjs    Pre-deploy checks
```

## Design

- **Colours** come from the app's `AppColors`: indigo `#6366F1` → violet `#8B5CF6` on midnight `#0B1220`, with emerald `#10B981` for "secure" states.
- **Fonts:** Plus Jakarta Sans (the app's font) for text and JetBrains Mono for codes, hashes and passwords.
- **Motion** respects the visitor's "reduce motion" setting.
- **Interactive demos** (password generator, leak-check explainer) run entirely in the browser and never touch the network.

## Before you publish

1. **Site address.** All canonical, Open Graph and sitemap URLs use `https://mulukanoorvarun.github.io/vaultix/`. If your repository has a different name, search for `mulukanoorvarun.github.io/vaultix` and replace it in every file, and update the `/vaultix/` paths in `404.html`.
2. **Play Store link.** The download buttons point to `https://play.google.com/store/apps/details?id=com.vaultix.password.docs.vault`. It starts working once the app is live.
3. **Legal pages.** Keep the Privacy Policy in step with the app. If you add analytics, crash reporting, sync or new permissions, update it and the "Last updated" date.
4. **Run the checks:**

   ```bash
   node tools/check-site.mjs
   ```

## Deploy to GitHub Pages

1. Create a repository named `vaultix` on GitHub.
2. Push this folder as the repository root:

   ```bash
   cd vaultix-website
   git init
   git add .
   git commit -m "Vaultix website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/vaultix.git
   git push -u origin main
   ```

3. On GitHub, go to **Settings → Pages**, set **Source** to **Deploy from a branch**, choose `main` and `/ (root)`, and save.
4. After a minute or two the site is live at `https://<your-username>.github.io/vaultix/`.
5. In Play Console, set the privacy policy URL to `https://<your-username>.github.io/vaultix/privacy-policy.html`.

## Preview locally

Open `index.html` in a browser, or serve the folder so the leak-check demo can use the browser's crypto API:

```bash
cd vaultix-website
npx serve .
```

## Updating the phone screens

The images in `assets/screens/` are cut from `../playstore_screenshots/`. When you regenerate the Play Store screenshots, cut new ones at the same size (544 × 1117, rounded corners, transparent background).
