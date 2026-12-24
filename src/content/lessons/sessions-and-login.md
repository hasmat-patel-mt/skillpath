---
title: Sessions and login
description: Remember a visitor between requests and protect pages that need a signed-in user.
module: interactivity
order: 6
minutes: 10
level: Intermediate
quiz:
  - question: Where is session data stored?
    options:
      - On the server
      - In the page's HTML
      - In a CSS file
      - In the URL
    answer: 0
    explain: The browser only holds a cookie with the session ID.
  - question: What should you call right after a successful login?
    options:
      - Astro.session.regenerate()
      - Astro.session.print()
      - window.reload()
      - Nothing at all
    answer: 0
    explain: A new session ID stops someone reusing an ID they planted before the login.
  - question: How should passwords be stored?
    options:
      - As plain text on the server
      - In an HTTP-only cookie that is sent along with each request
      - As a salted hash from a password hashing function
      - In localStorage, encoded as Base64 so it cannot be read
    answer: 2
---

HTTP forgets every request. A **session** lets the server remember a visitor: the data stays on the server, and the browser keeps only a cookie with an ID.

## Before you start

Sessions need pages rendered on demand. The Node, Cloudflare and Netlify adapters set up storage for you. With other adapters you choose a session driver in `astro.config.mjs`.

## Read and write

In a page it is `Astro.session`. In actions, endpoints and middleware it is `context.session`.

```astro
---
export const prerender = false;

const visits = ((await Astro.session?.get('visits')) ?? 0) + 1;
Astro.session?.set('visits', visits);
---

<p>You have opened this page {visits} times.</p>
```

## A login flow

```ts
// src/actions/index.ts
import { ActionError, defineAction } from 'astro:actions';
import { z } from 'astro/zod';
import { findUser, passwordMatches } from '../lib/users';

export const server = {
  login: defineAction({
    accept: 'form',
    input: z.object({ email: z.email(), password: z.string() }),
    handler: async ({ email, password }, context) => {
      const user = await findUser(email);
      if (!user || !(await passwordMatches(user, password))) {
        throw new ActionError({ code: 'UNAUTHORIZED', message: 'Wrong email or password.' });
      }
      await context.session?.regenerate();
      context.session?.set('userId', user.id);
    },
  }),
};
```

`findUser` and `passwordMatches` are your own code. Give the same error for a wrong email and a wrong password, so nobody can find out which accounts exist.

## Protect pages

Check the session in middleware:

```ts
import { defineMiddleware } from 'astro:middleware';

export const onRequest = defineMiddleware(async (context, next) => {
  if (context.url.pathname.startsWith('/account')) {
    const userId = await context.session?.get('userId');
    if (!userId) return context.redirect('/login');
  }
  return next();
});
```

Every protected page also needs `export const prerender = false;`. A prerendered page runs middleware only while the site is built, when there is no visitor to check.

To sign out, call `session.destroy()`.

## Don't build it all yourself

Real login also needs password hashing, rate limits, password resets and often two-step codes. For anything that matters, use a maintained authentication library or service.

Reference: [Sessions](https://docs.astro.build/en/guides/sessions/) in the Astro docs.

## Key takeaways

- Session data lives on the server; the cookie only holds an ID.
- Regenerate the ID after login, and destroy the session on logout.
- Guard private routes in middleware.
- Use a proven library for passwords.
