---
title: SEO, sitemap and RSS
description: Help people find your pages with good meta tags, a sitemap and a feed.
module: content
order: 5
minutes: 9
level: Beginner
quiz:
  - question: Which config value do the sitemap and RSS feed need?
    options:
      - base
      - site
      - outDir
      - srcDir
    answer: 1
    explain: Both list full addresses, so Astro must know your domain.
  - question: How should page titles be written?
    options:
      - The same on every page
      - Unique to each page and describing it
      - Left empty, so the search engine can choose one
      - Packed with as many keywords as will fit in the tag
    answer: 1
  - question: What is an RSS feed for?
    options:
      - Telling search engines which pages they must not visit
      - Letting readers and apps follow new content
      - Storing each reader's preferences between their visits
      - Compressing images and styles before they are sent out
    answer: 1
---

**SEO** means making pages easy for search engines and link previews to understand. Most of it is plain HTML.

## Meta tags in your layout

```astro
---
const { title, description } = Astro.props;
const canonical = Astro.site && new URL(Astro.url.pathname, Astro.site);
---

<head>
  <title>{title}</title>
  <meta name="description" content={description} />
  {canonical && <link rel="canonical" href={canonical} />}
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
</head>
```

Give every page its own title and description. Use one `h1`, real headings in order, and `alt` text on images.

## Set your address

```js
export default defineConfig({
  site: 'https://example.com',
});
```

## Sitemap

A sitemap lists your pages for search engines:

```bash
npx astro add sitemap
```

The build then writes `sitemap-index.xml`. It needs `site`. Pages rendered on demand from dynamic routes are not listed.

## RSS feed

```bash
npm install @astrojs/rss
```

Create `src/pages/rss.xml.js`:

```js
import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const posts = await getCollection('blog');
  return rss({
    title: 'My blog',
    description: 'New posts',
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/blog/${post.id}/`,
    })),
  });
}
```

This expects a `blog` collection with those fields.

References: [Sitemap](https://docs.astro.build/en/guides/integrations-guide/sitemap/) and [RSS](https://docs.astro.build/en/recipes/rss/) in the Astro docs.

## Key takeaways

- Unique titles, descriptions and headings matter most.
- Set `site` before adding a sitemap or feed.
- `@astrojs/sitemap` and `@astrojs/rss` do the file formats for you.
