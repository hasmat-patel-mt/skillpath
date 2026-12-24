---
title: Endpoints
description: Serve JSON, feeds and form handlers from files in src/pages.
module: content
order: 2.5
minutes: 10
level: Intermediate
quiz:
  - question: Which URL does src/pages/posts.json.ts create?
    options:
      - /posts.json.ts
      - /posts.json
      - /api/posts
      - /posts/
    answer: 1
    explain: The .ts extension is removed, and the rest of the file name is the path.
  - question: What must an endpoint function return?
    options:
      - A Response
      - An HTML string
      - A component
      - Nothing
    answer: 0
  - question: In a static project, what does an endpoint need to handle a POST from a visitor?
    options:
      - A getStaticPaths export that lists each possible request
      - export const prerender = false and an adapter
      - A .astro file extension in place of .ts or .js
      - Only an exported POST function, with no other change
    answer: 1
    explain: A static build has no server running, so the endpoint must be rendered on demand.
---

A page returns HTML. An **endpoint** returns anything else: JSON, an RSS feed, an image, or the answer to a form. It is a `.ts` or `.js` file in `src/pages`.

## A static JSON file

Export a function named `GET` that returns a `Response`:

```ts
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async () => {
  const posts = await getCollection('blog');
  const list = posts.map((post) => ({ id: post.id, title: post.data.title }));

  return new Response(JSON.stringify(list), {
    headers: { 'Content-Type': 'application/json' },
  });
};
```

Save it as `src/pages/posts.json.ts`, and the build writes `/posts.json`. In a static site this runs **once, at build time**.

## One file per entry

Endpoints use square brackets and `getStaticPaths()` exactly like pages:

```ts
import { getCollection } from 'astro:content';

export async function getStaticPaths() {
  const posts = await getCollection('blog');
  return posts.map((post) => ({ params: { id: post.id }, props: { post } }));
}

export function GET({ props }) {
  return new Response(JSON.stringify(props.post.data));
}
```

## An RSS feed

The official package writes the XML for you:

```bash
npm install @astrojs/rss
```

```ts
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
      link: `/blog/${post.id}/`,
    })),
  });
}
```

Save it as `src/pages/rss.xml.ts`, and set `site` in your Astro config so the links are complete.

## Endpoints that run on a server

To read what a visitor sends, the endpoint has to run for every request. Add an adapter, then opt that file out of prerendering:

```ts
import type { APIRoute } from 'astro';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const data = await request.formData();
  const email = data.get('email');

  if (typeof email !== 'string' || !email.includes('@')) {
    return new Response(JSON.stringify({ error: 'Enter a valid email' }), { status: 400 });
  }

  return new Response(JSON.stringify({ ok: true }), { status: 201 });
};
```

Check everything a visitor sends on the server, even if the form already checked it in the browser.

## Methods and redirects

Export one function per method: `GET`, `POST`, `PATCH`, `DELETE`. `ALL` catches any method you didn't name. The context also has `redirect()`:

```ts
export const GET: APIRoute = ({ redirect }) => redirect('/blog/', 307);
```

Reference: [Endpoints](https://docs.astro.build/en/guides/endpoints/) in the Astro docs.

## Key takeaways

- A `.ts` file in `src/pages` is an endpoint; its function returns a `Response`.
- By default, `GET` runs at build time and produces a file.
- `export const prerender = false` plus an adapter lets it answer live requests.
- Validate incoming data on the server.
