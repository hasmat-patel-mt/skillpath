---
title: "Frameworks and rendering"
description: "Decide where and when your HTML is made."
order: 12
minutes: 15
level: "Intermediate"
quiz:
  - question: "Which fits a documentation site that rarely changes?"
    options: ["Static generation", "Client rendering", "A desktop app"]
    answer: 0
    explain: "Pages built in advance are fast and cheap to serve."
  - question: "What does server-side rendering do?"
    options: ["Makes the HTML when a request arrives", "Makes the HTML only in the browser", "Makes images from the style sheet"]
    answer: 0
    explain: "Useful when content depends on the request."
  - question: "What should decide your framework?"
    options: ["What the project needs and the team knows", "Which one was released most recently", "Which one has the shortest name"]
    answer: 0
    explain: "Learn one well and the ideas transfer."
task: "Pick three sites you use. Guess how each is rendered, then check by viewing the page source."
solution: |
  Content visible in the source: rendered on the server or in advance.
  An almost empty body with a script: rendered in the browser.
---

A framework helps you build screens from parts. It also affects when the HTML is produced.

## Where the HTML comes from

| Way | When | Good for |
|---|---|---|
| Static (SSG) | At build time | Blogs, docs, marketing |
| Server (SSR) | On each request | Personal or fresh content |
| Client (CSR) | In the browser | Apps behind a sign-in |
| Mixed | Per page or part | Most larger sites |

**Hydration** is when scripts attach behaviour to HTML that is already on screen.

## The common choices

React, Vue, Angular and Svelte build interfaces. **Astro** suits content sites and sends little JavaScript; this site uses it. **Next.js**, **Nuxt** and **SvelteKit** add routing and server rendering to their frameworks.

Try the [React course](/courses/react/) or the [Astro course](/astro/).

## Worked example

What a visitor, or a search engine, receives before any script runs. Save as `render.mjs`:

```js
import { createServer } from 'node:http';

const rooms = ['Atlas', 'Banyan'];

const pages = {
  // server rendered: the names are already in the HTML
  '/server': `<ul>${rooms.map((room) => `<li>${room}</li>`).join('')}</ul>`,
  // client rendered: the HTML is empty until a script has run
  '/client': `<ul></ul><script>fetch('/api').then((r) => r.json()).then(draw)</script>`,
};

const server = createServer((request, response) => response.end(pages[request.url] ?? ''));
await new Promise((resolve) => server.listen(0, resolve));

for (const path of Object.keys(pages)) {
  const html = await (await fetch(`http://localhost:${server.address().port}${path}`)).text();
  console.log(path, 'HTML contains "Atlas":', html.includes('Atlas'));
}
server.close();
server.closeAllConnections();
```

You should see:

```text
/server HTML contains "Atlas": true
/client HTML contains "Atlas": false
```

Both show the same list in the end. Only one has it in the first reply.

| Page of the booking site | Render | Why |
|---|---|---|
| Home, rooms | Static | Same for everyone |
| Today’s free times | Server | Must be fresh |
| My bookings | Client or server | Private, behind sign-in |

## Common mistakes

| Mistake | What to do instead |
|---|---|
| A framework for three static pages | Plain HTML may be enough. |
| Client rendering a page that must be found | Send the content in the HTML. |
| Choosing by popularity alone | Choose by the pages you have. |

## Key takeaways

- Send HTML early when content matters.
- Ship less JavaScript where you can.
- Learn one framework deeply.
