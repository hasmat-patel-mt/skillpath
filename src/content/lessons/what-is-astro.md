---
title: What is Astro?
description: Meet the framework, the ideas behind it, and when it's the right tool.
module: foundations
order: 1
minutes: 6
level: Beginner
quiz:
  - question: What does Astro send to the browser by default?
    options:
      - A JavaScript bundle that builds the whole page
      - Static HTML, with no JavaScript by default
      - Only the CSS, with the HTML fetched afterwards
      - A server-rendered React app that is then hydrated
    answer: 1
    explain: Astro renders components to HTML at build time and only ships JavaScript for the parts you explicitly make interactive.
  - question: Which kind of site is Astro best suited to?
    options:
      - Content-rich sites such as blogs and docs
      - Dashboards where almost every element is live
      - Native mobile apps for phones and tablets
      - Command-line tools that run in a terminal window
    answer: 0
  - question: What is "Astro Islands"?
    options:
      - A hosting platform run by the Astro team
      - Interactive parts hydrated on a static page
      - A CSS framework
      - A testing library for checking components alone
    answer: 1
    explain: Each island loads its own JavaScript, so the rest of the page stays plain HTML.
---

Astro is a web framework for building **fast, content-focused websites**. You write pages out of components, Astro turns them into HTML, and the browser gets a page that is already finished. No framework has to boot up before anything shows.

## The core ideas

1. **Content-first.** Astro is designed for sites where content matters: blogs, documentation, portfolios, marketing pages and online stores.
2. **Zero JavaScript by default.** Components render on the server (at build time or on request) and ship as HTML and CSS. JavaScript only arrives when you ask for it.
3. **Islands architecture.** When part of a page needs interactivity, such as a search box or image carousel, you turn that one component into an *island* and hydrate it on its own. The rest stays static.
4. **Bring your own UI framework.** Use React, Vue, Svelte, Solid or Preact inside Astro, even several on the same page.
5. **Server or static, your choice.** Build a fully static site, render pages on demand, or mix both per route.

## A first look

This is a complete Astro page:

```astro
---
const greeting = 'Hello, Astro!';
const year = new Date().getFullYear();
---

<h1>{greeting}</h1>
<p>It's {year}, and this page ships zero JavaScript.</p>
```

The part between the `---` fences is code that runs **on the server**. Everything below is the template. Curly braces `{}` drop values into the HTML.

> **Try it:** the page you're reading was built with Astro. View the source in your browser and notice how little JavaScript there is.

## When to choose Astro

| Good fit | Probably not the best fit |
| --- | --- |
| Blogs, docs, marketing sites | Highly interactive apps (photo editors, spreadsheets) |
| Portfolios and landing pages | Apps where almost every element is dynamic |
| E-commerce storefronts | Real-time collaborative tools |

Even then, Astro can host a rich app as one big island. It just isn't where it shines.

## Key takeaways

- Astro renders to HTML first and adds JavaScript only where needed.
- Pages are built from components written in `.astro` files.
- Islands let you add interactivity without paying for it everywhere.
