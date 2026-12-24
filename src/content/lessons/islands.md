---
title: Islands & UI frameworks
description: Add interactivity with React, Svelte or others, and hydrate only what you need.
module: interactivity
order: 1
minutes: 10
level: Intermediate
quiz:
  - question: What happens to a React component that has no client directive?
    options:
      - It is hydrated as soon as the page finishes loading
      - It renders to static HTML, with no JavaScript
      - The build stops with an error
      - It stays on the server and re-renders after each click
    answer: 1
    explain: Without a client directive, Astro renders the component to HTML at build time and sends no JavaScript for it.
  - question: Which directive waits until the component scrolls into view?
    options:
      - client:load
      - client:idle
      - client:visible
      - client:media
    answer: 2
  - question: How do you add React support to an Astro project?
    options:
      - npx astro add react
      - npm install jquery
      - Rename .astro to .jsx
      - It's built in
    answer: 0
---

Static HTML is perfect until you need a counter, a search-as-you-type box, or a carousel. This is where **islands** come in: small interactive components in a sea of static HTML.

## Add a framework

Astro integrates with React, Preact, Solid, Svelte, Vue and more. The CLI wires everything up:

```bash
npx astro add react
```

That installs the integration and updates `astro.config.mjs`.

## Write a component

```jsx
// src/components/Counter.jsx
import { useState } from 'react';

export default function Counter({ start = 0 }) {
  const [count, setCount] = useState(start);
  return (
    <button onClick={() => setCount(count + 1)}>
      Clicked {count} times
    </button>
  );
}
```

## Use it in a page

```astro
---
import Counter from '../components/Counter.jsx';
---

<h1>Counter demo</h1>
<Counter start={5} />
<Counter start={5} client:load />
```

The first `<Counter />` renders as static HTML. It *looks* right but the button does nothing. The second adds a **client directive**, so Astro ships its JavaScript and hydrates it.

## Client directives

| Directive | When it hydrates | Use for |
| --- | --- | --- |
| `client:load` | Immediately on page load | Critical, above-the-fold UI |
| `client:idle` | When the browser is idle | Lower-priority interactivity |
| `client:visible` | When scrolled into view | Below-the-fold widgets |
| `client:media="(max-width: 600px)"` | When the media query matches | Mobile-only menus |
| `client:only="react"` | Client-side only, skipping server render | Components that can't render on the server |

Prefer the *laziest* directive that still feels good. Every hydrated island costs JavaScript.

## Sharing state between islands

Islands are independent, so they can't share React context. Use a small store such as **Nano Stores** (or the browser's `localStorage` and events) to share state across them.

## Passing children

Static Astro content can be slotted into a framework component:

```astro
<Modal client:load>
  <h2>Hello</h2>
  <p>This part was rendered by Astro.</p>
</Modal>
```

## When to skip frameworks entirely

For tiny interactions, such as toggling a menu or switching a theme, a plain `<script>` tag (next lesson) is lighter than any framework. This site's theme toggle and progress tracking use plain scripts, with no framework at all.

## Key takeaways

- Framework components render to static HTML unless given a `client:*` directive.
- Pick the laziest directive that works: `visible` or `idle` before `load`.
- Reach for a framework only when a plain script won't do.
