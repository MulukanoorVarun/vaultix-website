# Writing an article

## Steps

1. Pick a question from [the content plan](seo-strategy.md#next-articles). Check in `keyword-map.csv` that no page already answers it.
2. Create `tools/content/blog/your-article-address.md` from the template below. The file name becomes the web address, so keep it short and don't change it later.
3. Add a cover drawing with the same name in `tools/scenes.mjs`, then run `node tools/images.mjs`.
4. Run `node tools/build.mjs` and `node tools/check-site.mjs`.
5. Link to the new article from one or two older ones.

`status: draft` keeps an article off the site. Remove the line to publish.

## Template

```text
title: Search Result Title, Up to About 60 Characters
description: What the reader will learn, in 120 to 160 characters.
h1: The heading on the page
lede: One or two sentences under the heading.
card: One short line for the blog list.
category: basics
tags: first topic, second topic
keyword: the main phrase people search for
coverAlt: What the cover picture shows
related: why-reusing-passwords-is-dangerous, managing-multiple-passwords
features: password-manager, security-center
published: 2027-01-15
updated: 2027-01-15
status: draft

Answer the question in the first two sentences.

## A heading that says something

Text with a [link to another page](~features/autofill/) and a sourced fact. [1]

:::note
A short tip.
:::

:::sources
Name of the source | https://example.org/page
:::
```

- `category` must be one of the ids in `CATEGORIES` in `tools/build.mjs`.
- Leave one empty line between the settings and the article text.
- `~` at the start of a link means "from the site's root".
- `[1]` points to the first line under `:::sources`.
- Use `:::warn` for a warning.
- Change `updated` only when the content really changed.

## Before publishing

- Every statistic and official recommendation has a source, and you opened that source.
- Anything said about Vaultix is true in the current version of the app.
- The article is useful to someone who never installs Vaultix.
- It mentions the main phrase where it fits, not in every paragraph.
- It links to one or two feature pages at most.
