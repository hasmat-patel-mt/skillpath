---
title: Pages & file-based routing
description: How files in src/pages become URLs, and how to link between them.
module: building
order: 1
minutes: 7
level: Beginner
quiz:
  - question: Which file creates the /about route?
    options:
      - src/about.astro
      - src/pages/about.astro
      - src/routes/about.astro
      - public/about.astro
    answer: 1
  - question: What URL does src/pages/blog/index.astro create?
    options:
      - /blog/index
      - /blog/
      - /index/blog
      - It doesn't create a route
    answer: 1
    explain: An index file represents its folder, so blog/index.astro serves /blog/.
  - question: Besides .astro, which file types can be pages?
    options:
      - Only .astro
      - .md and .html too
      - .css and .json only
      - .exe
    answer: 1
---

Astro uses **file-based routing**: the structure of `src/pages` *is* your site map. No router configuration required.

## Files become URLs

```text
src/pages/
├── index.astro          →  /
├── about.astro          →  /about
├── contact/
│   └── index.astro      →  /contact
└── blog/
    ├── index.astro      →  /blog
    └── first-post.md    →  /blog/first-post
```

Pages can be `.astro`, `.md`, `.html`, and even `.ts` or `.js` files that return data (endpoints).

## Linking between pages

Use plain HTML anchors. There is no special `<Link>` component:

```astro
<nav>
  <a href="/">Home</a>
  <a href="/about/">About</a>
  <a href="/blog/">Blog</a>
</nav>
```

> **Tip:** use root-relative links (`/about/`). They work from any page, whatever its depth.

## Highlighting the current page

`Astro.url` gives you the current URL inside any page or component:

```astro
---
const path = Astro.url.pathname;
const links = [
  { href: '/', label: 'Home' },
  { href: '/about/', label: 'About' },
];
---

<nav>
  {links.map((l) => (
    <a href={l.href} aria-current={path === l.href ? 'page' : undefined}>
      {l.label}
    </a>
  ))}
</nav>
```

## A 404 page

Add `src/pages/404.astro` and Astro serves it for unknown URLs, both in dev and on most hosts:

```astro
---
---
<h1>Page not found</h1>
<a href="/">Back home</a>
```

## Key takeaways

- A file in `src/pages` becomes a route. Folders become path segments.
- `index` files represent their folder.
- Link with ordinary `<a>` tags, and use `Astro.url` to detect the current page.
