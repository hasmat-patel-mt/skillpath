---
title: Environment variables
description: Keep settings and secrets outside your code, with type checking from astro:env.
module: interactivity
order: 7
minutes: 8
level: Intermediate
quiz:
  - question: Which variables does import.meta.env expose to browser code?
    options:
      - Every one in .env
      - Only those starting with PUBLIC_
      - Only those declared as secrets in the schema
      - None, unless the page is rendered on demand
    answer: 1
  - question: Where do you import a secret from when using astro:env?
    options:
      - astro:env/client
      - astro:env/server
      - public/env.js
      - astro:secrets
    answer: 1
  - question: Should your .env file be committed to Git?
    options:
      - Yes, always, so that the host can read the values
      - Only in public repositories
      - No, commit an example file without real values
      - Yes, but delete the secret values after the first commit
    answer: 2
---

An **environment variable** is a setting that lives outside your code: an API address, a key, or anything that differs between your computer and the live site.

## The .env file

Put it in the project root:

```bash
PUBLIC_SITE_NAME=SkillPath
API_TOKEN=keep-this-private
```

Add `.env` to `.gitignore`. Commit a `.env.example` with the names but not the real values.

## The simple way

```astro
---
const token = import.meta.env.API_TOKEN;
const name = import.meta.env.PUBLIC_SITE_NAME;
---

<h1>{name}</h1>
```

Server code can read every variable. Browser scripts only get names that start with `PUBLIC_`. Never put a secret behind that prefix, because anyone can read it.

## The typed way: astro:env

Describe your variables once:

```js
import { defineConfig, envField } from 'astro/config';

export default defineConfig({
  env: {
    schema: {
      PUBLIC_SITE_NAME: envField.string({ context: 'client', access: 'public' }),
      API_TOKEN: envField.string({ context: 'server', access: 'secret' }),
      PAGE_SIZE: envField.number({ context: 'server', access: 'public', default: 10 }),
    },
  },
});
```

Then import them by name:

```ts
import { PUBLIC_SITE_NAME } from 'astro:env/client';
import { API_TOKEN, PAGE_SIZE } from 'astro:env/server';
```

A missing or wrong value now gives a clear error instead of a silent `undefined`. A secret cannot be imported into browser code.

## In the config file

`astro.config.mjs` runs before `.env` is loaded. Use Vite's `loadEnv` there:

```js
import { loadEnv } from 'vite';

const env = loadEnv(process.env.NODE_ENV ?? 'development', process.cwd(), '');
```

## On your host

`.env` stays on your computer. Enter the same names in your hosting provider's settings.

Reference: [Environment variables](https://docs.astro.build/en/guides/environment-variables/) in the Astro docs.

## Key takeaways

- Keep secrets in `.env`, and keep `.env` out of Git.
- `PUBLIC_` means visible to everyone.
- `astro:env` adds types and checks.
- Set the values again on the server that runs your site.
