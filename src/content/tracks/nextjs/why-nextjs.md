---
title: "Why Next.js, and ways of rendering"
description: "Know what the framework adds to React."
order: 1
minutes: 13
level: "Beginner"
quiz:
  - question: "What does Next.js add to React?"
    options: ["Routing and server rendering","A second templating language","A replacement for JavaScript"]
    answer: 0
    explain: "React builds components; Next handles the application around them."
  - question: "When is static rendering a good fit?"
    options: ["Content that is the same for everyone","A private inbox for each person","A live game with many players"]
    answer: 0
    explain: "It can be built once and served to all."
  - question: "What does a single page app do at first load?"
    options: ["Builds the screen in the browser","Sends finished HTML for each page","Runs the database on the phone"]
    answer: 0
    explain: "The browser needs the script before showing content."
task: "Pick three pages of a shop and decide how each should be rendered, with a reason."
solution: |
  product page: cached server render, same for all, updated now and then
  basket: per user, rendered on request or in the browser
  help article: static
---

**React** draws components. **Next.js** is a framework around it: routing, server rendering, data loading, optimised images and fonts, and deployment.

## Ways of rendering

| Way | HTML is made | Good for |
|---|---|---|
| CSR, client side | In the browser | Tools behind a sign-in |
| SSR, server side | For each request | Personal or changing content |
| SSG, static | At build time | Docs, marketing, blogs |
| Mixed | A static shell plus streamed parts | Most real pages |

Next.js lets one app, even one page, use a mix.

## Before you start

You need React basics. Take the [React course](/courses/react/) first. React Router in framework mode (the successor to Remix) is another full framework.

## See it in a real build

This course builds a job tracker. `npm run build` shows how each of its finished pages is made:

```text
Route (app)           Revalidate  Expire
┌ ○ /                         1h      1d
├ ○ /_not-found
├ ƒ /api/jobs
├ ○ /help
├ ◐ /jobs
├   /jobs/(.)[id]
│ └ ◐ /jobs/(.)[id]
├   /jobs/[id]
│ └ ◐ /jobs/[id]
├ ○ /opengraph-image
└ ○ /sign-in
```

| Mark | Meaning | In the tracker |
|---|---|---|
| ○ | Made once, at build time | Home, help, sign in |
| ◐ | A fixed frame first, the rest streamed in | The job pages |
| ƒ | Made for each request | The API |

The `1h` and `1d` beside `/` say how long its cached data is reused. You will meet each of these again.

## Key takeaways

- Next.js is React plus the application parts.
- Choose rendering per page.
- Send real HTML early when content matters.
