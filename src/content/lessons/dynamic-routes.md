---
title: Dynamic routes
description: Generate one page per entry with [slug] files and getStaticPaths().
module: content
order: 2
minutes: 9
level: Intermediate
quiz:
  - question: What does a file named [slug].astro represent?
    options:
      - A literal URL containing brackets
      - A route with a variable segment
      - A hidden file
      - A component named slug
    answer: 1
  - question: In a static build, what must a dynamic route export?
    options:
      - getStaticPaths()
      - generate()
      - routes[]
      - default export only
    answer: 0
    explain: Astro needs to know every URL in advance to pre-build each page.
  - question: How do you pass a whole content entry to the page without refetching it?
    options:
      - Through the props returned by getStaticPaths
      - Through localStorage, written during the build
      - Through a cookie
      - Through the params object, as the entry itself
    answer: 0
---

You can't write a file for every blog post by hand. A **dynamic route** is one template that Astro stamps out once per entry.

## Square brackets make a parameter

```text
src/pages/blog/[slug].astro    →  /blog/hello-world, /blog/second-post, ...
src/pages/[lang]/about.astro   →  /en/about, /fr/about
src/pages/docs/[...path].astro →  /docs/a, /docs/a/b/c   (rest parameter)
```

## getStaticPaths()

In a static site, Astro builds every page ahead of time, so it must be told which values the parameter can take. Export `getStaticPaths` from the page:

```astro
---
import { getCollection, render } from 'astro:content';
import BaseLayout from '../../layouts/BaseLayout.astro';

export async function getStaticPaths() {
  const posts = await getCollection('posts');
  return posts.map((post) => ({
    params: { slug: post.id },
    props: { post },
  }));
}

const { post } = Astro.props;
const { Content } = await render(post);
---

<BaseLayout title={post.data.title}>
  <h1>{post.data.title}</h1>
  <Content />
</BaseLayout>
```

Each returned object has:

- **`params`**, the values that fill the brackets in the URL.
- **`props`**, optional data handed to that page through `Astro.props`, so you don't query again.

The lesson page you're reading right now (`src/pages/lessons/[id].astro`) works exactly this way, and also passes the previous and next lessons as props.

## Reading params

```astro
---
const { slug } = Astro.params;
---
<p>You're viewing: {slug}</p>
```

## Pagination helper

For long lists, Astro offers `paginate()` inside `getStaticPaths`:

```astro
---
export async function getStaticPaths({ paginate }) {
  const posts = await getCollection('posts');
  return paginate(posts, { pageSize: 10 });
}
const { page } = Astro.props; // page.data, page.url.next, page.currentPage...
---
```

Name the file `[page].astro` and you get `/blog/1`, `/blog/2`, and so on.

## Server-rendered routes

With SSR (covered later), `getStaticPaths` isn't needed. The route reads `Astro.params` at request time and can look up data on demand.

## Key takeaways

- `[param]` in a filename creates a variable route segment.
- Static sites export `getStaticPaths()` returning `params` and optional `props`.
- Use `Astro.params` for the URL values and `Astro.props` for the data you passed along.
