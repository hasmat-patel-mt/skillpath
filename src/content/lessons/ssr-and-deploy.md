---
title: SSR & deployment
description: Choose static or on-demand rendering, then ship your site to the web.
module: interactivity
order: 3
minutes: 9
level: Intermediate
quiz:
  - question: What is Astro's default output mode?
    options:
      - Server-rendered, with pages built on each request
      - Static, with pages built ahead of time
      - Client-rendered, with pages built by the browser
      - Hybrid, with every page needing its own output setting
    answer: 1
  - question: What do you need to render pages on demand?
    options:
      - An adapter for your host, such as Node
      - A UI framework such as React or Svelte
      - A client:load directive on each page's layout
      - Nothing extra
    answer: 0
  - question: Which command produces the files you deploy from a static site?
    options:
      - npm run dev
      - npm run build
      - npm run preview
      - npm install
    answer: 1
    explain: The result is in the dist/ folder, which any static host can serve.
---

You've built a site; now let it loose on the internet. First choose how its pages are produced.

## Static vs on-demand

| | Static (default) | On-demand (SSR) |
| --- | --- | --- |
| **When HTML is made** | Once, at build time | On each request |
| **Hosting** | Any static host or CDN | Needs a server or serverless platform |
| **Best for** | Blogs, docs, marketing | Logins, personalised pages, live data |

Static is faster, cheaper and simpler. Start there, and add server rendering only where you need it.

## Building a static site

```bash
npm run build
```

Everything lands in `dist/`. Upload that folder to any static host: **Netlify**, **Vercel**, **Cloudflare Pages**, **GitHub Pages**, S3, or your own server.

Set your site's address in `astro.config.mjs` so canonical URLs and sitemaps are correct:

```js
export default defineConfig({
  site: 'https://my-astro-site.example.com',
});
```

## Turning on server rendering

Add an **adapter** for where you'll host it. For Node:

```bash
npx astro add node
```

Then opt specific pages into on-demand rendering:

```astro
---
export const prerender = false;

const query = Astro.url.searchParams.get('q');
const results = await searchProducts(query);
---

<h1>Results for {query}</h1>
```

Pages without `prerender = false` are still built statically, so you can mix both in one project.

## Server-only features

On-demand pages can use:

- `Astro.cookies` and `Astro.request` for sessions and headers
- **Endpoints**: `src/pages/api/hello.ts` exporting a `GET` function
- **Middleware**: `src/middleware.ts` to run code before every request
- **Actions** for type-safe form handlers

```ts
// src/pages/api/hello.ts
export const prerender = false;

export function GET() {
  return Response.json({ message: 'Hello from the server' });
}
```

## Pre-flight checklist

1. `npm run build` finishes without errors.
2. `npm run preview` looks right locally.
3. `site` is set in the config.
4. Images have `alt` text and links aren't broken.
5. A `404.astro` page exists.

## Key takeaways

- Static output is the default. Deploy `dist/` anywhere.
- An adapter plus `prerender = false` enables on-demand pages.
- Mixing static and server routes is normal; use the simplest option per page.

That completes the course. The [cheat sheet](/cheatsheet/) collects the syntax from every lesson on one page.
