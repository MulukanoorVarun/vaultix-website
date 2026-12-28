# Launch and SEO checklist

All settings named here are in `tools/site.config.mjs`. After changing one, run `node tools/build.mjs`, then `node tools/check-site.mjs`, and commit the result.

## Before publishing

- [ ] Someone responsible for the business has read the Privacy Policy and Terms. A lawyer should review them too.
- [ ] The Privacy Policy matches the Data safety form in Play Console.
- [ ] The free limits and Pro details match the app version people will download.
- [ ] The support email is right and someone reads it.
- [ ] `node tools/check-site.mjs` passes.
- [ ] You've looked at the home page, one feature page and one article on a real phone, in light and dark mode.

## Decide on the address first

The site can stay at `https://mulukanoorvarun.github.io/vaultix-website/`. A domain of your own is better for search and trust, and it's easiest to change before Google has indexed the pages.

To use one:

1. Buy the domain and set it under **Settings > Pages > Custom domain** in the GitHub repository. Follow GitHub's DNS steps and turn on **Enforce HTTPS**.
2. Change `siteUrl` to the new address and rebuild. This updates canonical links, the sitemap, structured data and `robots.txt`.
3. Update the Privacy Policy address in Play Console and the website links in the app.

On the current address, search engines ignore our `robots.txt`, because they only read it at the top of a domain. Nothing is blocked, but Google won't find the sitemap by itself. You need to submit it.

## Publish

- [ ] Commit and push to the branch that GitHub Pages uses.
- [ ] Open the home page, `/privacy-policy.html` and `/terms-of-service.html` on the live site.
- [ ] Open an address that doesn't exist and check that the Vaultix 404 page appears.
- [ ] Open `/sitemap.xml`.

## When the app is public on Google Play

- [ ] Open the Play listing in a private browser window to confirm that anyone can see it.
- [ ] Set `playStoreLive: true` and rebuild. The buttons now go to Google Play.
- [ ] Press a button on a phone and check that the right app opens.

Links to Google Play carry campaign tags, so Play Console can show installs that came from the site.

## Google Search Console

1. Go to `https://search.google.com/search-console` and add a property.
   - On the github.io address, choose **URL prefix** and enter the full site address, including `/vaultix-website/`.
   - On your own domain, choose **Domain** and verify with the DNS record Google gives you. You can skip steps 2 and 3.
2. Choose the **HTML tag** method. Copy only the code inside `content="..."` into `googleSiteVerification`.
3. Rebuild, publish, and press **Verify**. Leave the code in place afterwards.
4. Open **Sitemaps**, enter `sitemap.xml` and submit it.
5. Use **URL Inspection** and **Request indexing** for the home page, the password generator, the offline password manager page and two articles.

Bing works the same way at `https://www.bing.com/webmasters`. It can import the site from Search Console, or you can use `bingSiteVerification`.

## Google Analytics (optional)

Analytics is off until you add an ID.

1. Create a GA4 property with a **Web** data stream.
2. Copy the ID that starts with `G-` into `ga4MeasurementId`, rebuild and publish. The Privacy Policy text about analytics updates itself.
3. Visit the site and accept analytics. Check that you appear in the **Realtime** report.
4. Mark `play_store_click` as a key event.

| Event | When it's sent |
|---|---|
| `play_store_click` | A Google Play button is pressed. `cta_name` says which one |
| `download_page_click` | A button leading to our download page is pressed |
| `notify_click` | Someone presses the email link that asks to hear about the launch |
| `contact_click` | Someone presses a support email link |
| `use_tool` | Someone uses the password generator. The password itself is never sent |

To see `cta_name` and `tool_name` in reports, register them as custom dimensions. Visitors who decline aren't counted, so the numbers will be lower than real traffic.

## Check the live site

- [ ] [Rich Results Test](https://search.google.com/test/rich-results): home page, a feature page and an article have no errors.
- [ ] [PageSpeed Insights](https://pagespeed.web.dev/): home page and an article on mobile. Aim for LCP under 2.5 seconds, CLS under 0.1 and INP under 200 ms.
- [ ] Send the home page and an article to yourself on WhatsApp and check the preview picture.
- [ ] Search Console shows the sitemap as **Success**.

FAQ markup is included because it describes the page, but Google rarely shows it in results. Don't expect expandable questions there.

## Keep watching

**Weekly for the first month**

- [ ] Search Console **Pages** report: are pages being indexed? A new site can take weeks.
- [ ] Any errors under **Sitemaps** or **Security and manual actions**.

**Monthly**

- [ ] Searches, clicks and positions, using the table in [the strategy](seo-strategy.md#improving-pages-with-search-console).
- [ ] Core Web Vitals. This stays empty until the site has enough visitors.
- [ ] Which pages lead to `play_store_click`.

**With every app release**

- [ ] Update limits, features, permissions, screenshots and the Privacy Policy if they changed.

**Every six months**

- [ ] Open the sources linked in the articles. Official pages move.
