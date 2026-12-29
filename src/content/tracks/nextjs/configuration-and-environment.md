---
title: "Configuration, environment and runtimes"
description: "Keep settings and secrets where they belong."
order: 16
minutes: 15
level: "Intermediate"
quiz:
  - question: "Which variables are sent to the browser?"
    options: ["Those starting with NEXT_PUBLIC_","Every variable in the file","Those written in lower case"]
    answer: 0
    explain: "Never give a secret that prefix."
  - question: "Which file should not be committed?"
    options: [".env.local","next.config.ts","app/layout.tsx"]
    answer: 0
    explain: "It holds local secrets."
  - question: "Which runtime supports the full Node.js API?"
    options: ["Node.js","Edge","Browser"]
    answer: 0
    explain: "The Edge runtime is a smaller set."
task: "Read a secret in a Server Component and a public value in a client one."
solution: |
  .env.local: API_KEY=abc and NEXT_PUBLIC_SITE_NAME=Tracker
---

```bash
# .env.local
DATABASE_URL=postgres://localhost/tracker
NEXT_PUBLIC_SITE_NAME=Tracker
```

```ts
export const databaseUrl = process.env.DATABASE_URL; // server only
export const siteName = process.env.NEXT_PUBLIC_SITE_NAME; // also in the browser
```

Public values are written into the build, so changing one needs a new build.

## next.config.ts

Redirects, headers, image hosts and features such as `cacheComponents`.

## Extras

- **MDX** lets you write pages in Markdown with components.
- A **custom server** is rarely needed and gives up some optimisations.
- Use the **Node.js runtime** unless you have a reason not to.

## Worked example

Add a permanent redirect and a security header. Replace `next.config.ts`:

`next.config.ts`:

```ts
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [{ source: '/applications', destination: '/jobs', permanent: true }];
  },
  async headers() {
    return [{ source: '/:path*', headers: [{ key: 'X-Content-Type-Options', value: 'nosniff' }] }];
  },
};

export default nextConfig;
```

Then make a missing secret obvious. Save this as `instrumentation.ts`, beside `app`:

```ts
// Runs once when the server starts: stop early if a setting is missing.
export function register() {
  if (!process.env.SESSION_SECRET) throw new Error('Set SESSION_SECRET before starting the app.');
}
```

Start without the secret and every page answers 500, with that sentence in the log.

## Common mistakes

| What you see | Why, and the fix |
|---|---|
| A redirect or header does not apply | Restart after changing `next.config.ts`. |
| A new public value does not show | It is written into the build. Build again. |

## Key takeaways

- Secrets have no public prefix.
- Validate settings at start.
- Keep defaults until you need otherwise.
