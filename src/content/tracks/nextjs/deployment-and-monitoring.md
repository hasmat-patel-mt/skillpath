---
title: "Deployment and monitoring"
description: "Put the app online and watch it."
order: 18
minutes: 12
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

## Key takeaways

- Build, then start.
- Know which features your host supports.
- Monitor from the first day.
