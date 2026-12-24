---
title: "Configuration, environment and runtimes"
description: "Keep settings and secrets where they belong."
order: 16
minutes: 11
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

## Key takeaways

- Secrets have no public prefix.
- Validate settings at start.
- Keep defaults until you need otherwise.
