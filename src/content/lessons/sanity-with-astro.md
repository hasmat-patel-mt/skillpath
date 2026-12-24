---
title: Building Astro pages from Sanity
description: Fetch Sanity content at build time, render rich text and images, and rebuild when editors publish.
module: cms
order: 4
minutes: 12
level: Intermediate
quiz:
  - question: In a static Astro site, when is Sanity content fetched?
    options:
      - On every page view, by a script in the visitor's browser
      - At build time, so the HTML already contains it
      - Only while the Studio is running on your own computer
      - Never, because the content has to be copied in by hand
    answer: 1
  - question: An editor publishes a change, but the live static site still shows the old text. What is missing?
    options:
      - A refresh of the Studio in the editor's browser
      - A rebuild, usually triggered by a webhook
      - A new Sanity dataset
      - A longer cache time on the site's images and pages
    answer: 1
    explain: The HTML was generated before the edit. A Sanity webhook that calls your host's deploy hook rebuilds the site after every publish.
  - question: Which package builds image URLs that respect the crop and hotspot set in the Studio?
    options:
      - "@sanity/image-url"
      - astro:assets
      - "@sanity/code-input"
      - "@sanity/vision"
    answer: 0
---

With a schema and a query, the last step is getting the content into Astro pages. The approach depends on how often the content changes and how you deploy, but most sites start the same way: fetch at build time and output static HTML.

## Connect a client

Install the client in the Astro project:

```bash
npm install @sanity/client
```

Create it once and reuse it:

```ts
// src/lib/sanity.ts
import { createClient } from '@sanity/client';

export const client = createClient({
  projectId: import.meta.env.SANITY_PROJECT_ID,
  dataset: import.meta.env.SANITY_DATASET,
  apiVersion: '2025-01-01',
  useCdn: false,
});
```

Keep the IDs in `.env`. A public dataset needs no token for reading published content. A private dataset needs a read token, which must never be sent to the browser.

`apiVersion` pins the API behaviour to a date, so a future change at Sanity cannot silently change your results.

## Fetch in a page

The simplest pattern queries Sanity in a page's frontmatter:

```astro
---
import { client } from '../lib/sanity';

const lessons = await client.fetch(
  `*[_type == "lesson"] | order(order asc){ title, "slug": slug.current }`,
);
---
<ul>
  {lessons.map((l) => <li><a href={`/lessons/${l.slug}/`}>{l.title}</a></li>)}
</ul>
```

During a build this runs once. In `astro dev` it runs on each request, so a published change appears on the next reload. This course's home page works this way.

## One page per document

Dynamic routes work as with local content: return one entry per slug from `getStaticPaths`.

```astro
---
// src/pages/lessons/[slug].astro
import { client } from '../../lib/sanity';

export async function getStaticPaths() {
  const lessons = await client.fetch(`*[_type == "lesson"]{ "slug": slug.current, title, description }`);
  return lessons.map((lesson) => ({ params: { slug: lesson.slug }, props: { lesson } }));
}

const { lesson } = Astro.props;
---
<h1>{lesson.title}</h1>
```

## Or: a content collection with a custom loader

Astro's content layer accepts a **loader** function, so Sanity can feed a collection just like Markdown files do. This course uses this pattern for its lessons:

```ts
// src/content.config.ts
const lessons = defineCollection({
  loader: sanityLessonsLoader(),
  schema: z.object({ title: z.string(), order: z.number() }),
});
```

The benefit: pages keep using `getCollection('lessons')` and `render(entry)`, the schema still validates every document, and switching between files and Sanity is a one-line change.

## Rich text

Portable Text is JSON, so it has to be turned into HTML. Two common routes:

- Render it with a Portable Text component, such as the `astro-portabletext` package, mapping each block type to an Astro component.
- Convert it to Markdown and reuse Astro's Markdown pipeline. This course does that, so code highlighting and heading anchors work the same for every lesson.

## Images

Images are stored as assets on Sanity's CDN. Build URLs with `@sanity/image-url`, which applies the editor's crop and hotspot and can resize and convert on the fly:

```ts
import { createImageUrlBuilder } from '@sanity/image-url';

const builder = createImageUrlBuilder({ projectId: 'hzbtvdls', dataset: 'production' });
const url = builder.image(lesson.cover).width(1200).auto('format').url();
```

## Publishing goes live

A static site only changes when it is rebuilt. To make publishing in the Studio update the live site:

1. In your host (Netlify, Vercel, Cloudflare Pages), create a **deploy hook**. It is a URL that starts a new build.
2. In sanity.io/manage, under API, add a **webhook** that calls that URL when documents change, filtered to the types your site uses, for example `_type in ["lesson", "homePage"]`.
3. Publish a change and watch the build start.

If content must change instantly, render those pages on demand instead (`export const prerender = false` with an adapter) and fetch on every request, ideally through Sanity's CDN with `useCdn: true`.

## Key takeaways

- Create one `@sanity/client` and keep project settings in `.env`.
- Fetch in frontmatter, in `getStaticPaths`, or through a content collection loader.
- Turn Portable Text into HTML with a renderer or by converting it to Markdown.
- Static sites need a rebuild after publishing: connect a Sanity webhook to a deploy hook.
