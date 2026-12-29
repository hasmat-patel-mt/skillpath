---
title: "Deployment and monitoring"
description: "Put the app online and watch it."
order: 18
minutes: 18
level: "Advanced"
quiz:
  - question: "Which deployment supports every feature?"
    options: ["A Node.js server or container","A static export to any host","A folder sent by email"]
    answer: 0
    explain: "Static export has limits."
  - question: "What runs the production app on your server?"
    options: ["next build then next start","next dev left running","The test command"]
    answer: 0
    explain: "The development server is not for production."
  - question: "What should you watch after release?"
    options: ["Errors and slow pages","The number of files","The editor settings"]
    answer: 0
    explain: "Users feel these."
task: "Deploy the app, set the environment variables and check a page from your phone."
solution: |
  npm run build
  npm run start
---

| Option | Note |
|---|---|
| Node.js server | All features: `next build`, then `next start` |
| Docker | All features; `output: "standalone"` gives a smaller image |
| Static export | Plain files, without server features |
| Platform adapter | A host's integration, such as Vercel |

## Before release

- Environment variables set on the host.
- Database migrations run.
- A way to go back to the previous version.

## Watch it

Log errors on the server, measure Core Web Vitals and use OpenTelemetry through the `instrumentation` file for tracing. Running several servers needs a shared cache.

## Worked example

Add a second function to `instrumentation.ts`, to log every server error. The whole file is now:

`instrumentation.ts`:

```ts
import type { Instrumentation } from 'next';

// Runs once when the server starts: stop early if a setting is missing.
export function register() {
  if (!process.env.SESSION_SECRET) throw new Error('Set SESSION_SECRET before starting the app.');
}

// Called for every unexpected server error.
export const onRequestError: Instrumentation.onRequestError = (error, request, context) => {
  console.error(`[error] ${request.method} ${request.path} (${context.routePath}):`, error instanceof Error ? error.message : error);
};
```

A failing page then leaves a line like this:

```text
[error] GET /jobs?status=broken (/jobs): A made-up failure
```

For a server of your own, add `output: 'standalone'` to `next.config.ts`, then:

```bash
npm run build
cp -r .next/static .next/standalone/.next/
cp -r public .next/standalone/
SESSION_SECRET=your-long-secret DATABASE_FILE=/var/data/tracker.db node .next/standalone/server.js
```

Keep the database outside the build folder. A file database does not suit serverless hosts such as Vercel: use a hosted database there.

## Common mistakes

| What you see | Why, and the fix |
|---|---|
| Every page answers 500 on the server | `.env.local` is not copied into the standalone folder. Set the variables on the server. |
| No styles or pictures | Copy `.next/static` and `public` as above. |
| Data is gone after a new release | The database was inside the build folder. |

## Key takeaways

- Build, then start.
- Know which features your host supports.
- Monitor from the first day.
