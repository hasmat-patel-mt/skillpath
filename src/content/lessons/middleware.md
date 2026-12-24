---
title: Middleware
description: Run code before every page, share data through locals and guard routes.
module: interactivity
order: 4
minutes: 9
level: Intermediate
quiz:
  - question: Where does Astro look for middleware?
    options:
      - src/pages/middleware.astro
      - src/middleware.ts
      - public/middleware.js
      - astro.config.mjs
    answer: 1
  - question: How do you pass data from middleware to a page?
    options:
      - Through context.locals, read as Astro.locals
      - Through localStorage
      - Through a global variable shared by every request
      - Through query parameters added to the page's address
    answer: 0
  - question: When does middleware run for a prerendered page?
    options:
      - On every visit
      - At build time
      - Never
      - Only in the browser
    answer: 1
    explain: There is no visitor at build time, so you can't check cookies or logins for static pages.
---

**Middleware** is a function that runs before a page or endpoint is rendered. Use it for work that many routes share: logging, adding headers, loading the current user, or blocking private pages.

## The smallest middleware

Create `src/middleware.ts` and export `onRequest`:

```ts
import { defineMiddleware } from 'astro:middleware';

export const onRequest = defineMiddleware(async (context, next) => {
  console.log('Rendering', context.url.pathname);
  return next();
});
```

`next()` renders the route. You must return it, or return a `Response` of your own.

## Share data with locals

`context.locals` is an object that lasts for one request. Whatever you put in it, pages and endpoints can read:

```ts
export const onRequest = defineMiddleware(async (context, next) => {
  context.locals.theme = context.cookies.get('theme')?.value ?? 'dark';
  return next();
});
```

```astro
---
const { theme } = Astro.locals;
---

<p>Current theme: {theme}</p>
```

Tell TypeScript what `locals` contains in `src/env.d.ts`:

```ts
declare namespace App {
  interface Locals {
    theme: string;
  }
}
```

## Protect a section

Return a redirect instead of calling `next()`:

```ts
export const onRequest = defineMiddleware(async (context, next) => {
  const isPrivate = context.url.pathname.startsWith('/account');
  const session = context.cookies.get('session')?.value;

  if (isPrivate && !session) {
    return context.redirect('/login');
  }

  return next();
});
```

This only shows the shape. A real login must also **verify** the session on the server, because anyone can create a cookie.

## Change the response

`next()` returns the response, so you can adjust it on the way out:

```ts
export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();
  response.headers.set('X-Content-Type-Options', 'nosniff');
  return response;
});
```

## Several middlewares

Keep each job separate and chain them with `sequence`:

```ts
import { sequence } from 'astro:middleware';

export const onRequest = sequence(logger, auth, headers);
```

They run in that order on the way in, and in reverse on the way out.

## When it runs

- **On-demand pages:** on every request. Cookies and headers work here.
- **Prerendered pages:** once, while the site is built.

So a route guard needs the protected pages to be rendered on demand, with `export const prerender = false` and an adapter.

Reference: [Middleware](https://docs.astro.build/en/guides/middleware/) in the Astro docs.

## Key takeaways

- `src/middleware.ts` exports `onRequest`, which returns `next()` or a `Response`.
- Share per-request data through `locals`.
- Use `sequence` to combine several middlewares.
- Guards and cookies only work on routes rendered on demand.
