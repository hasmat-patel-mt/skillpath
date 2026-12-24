---
title: Styling your site
description: Scoped CSS, global styles, CSS variables and Tailwind.
module: building
order: 3
minutes: 9
level: Beginner
quiz:
  - question: What is the default behaviour of a <style> tag in an .astro component?
    options:
      - It applies to every page on the site
      - It is scoped to that component
      - It is ignored unless is:inline is added
      - It applies in development but not in the build
    answer: 1
    explain: Astro adds a unique attribute to matching elements, so your h1 rule won't leak to other components.
  - question: Which attribute makes a <style> block global?
    options:
      - global
      - is:global
      - scope="none"
      - ':root'
    answer: 1
  - question: Where do you import a global stylesheet?
    options:
      - Only in the integrations list of astro.config.mjs
      - In a layout or page's frontmatter
      - In public/
      - In the scripts section of the project's package.json
    answer: 1
---

Astro gives you several ways to style a site. You can mix them freely.

## Scoped styles (the default)

A `<style>` tag inside a component only affects that component's elements:

```astro
<h1>Scoped title</h1>

<style>
  h1 {
    color: rebeccapurple;
    font-size: 2rem;
  }
</style>
```

Astro rewrites the selector (adding a hash) so it can't clash with other components. Use plain, simple selectors without worrying about naming collisions.

## Global styles

Use `is:global` for rules that must reach everything, or put them in a CSS file and import it:

```astro
---
// in a layout
import '../styles/global.css';
---
```

```css
/* src/styles/global.css */
:root {
  --brand: #7c3aed;
}
body {
  font-family: system-ui, sans-serif;
  line-height: 1.6;
}
```

To reach inside a child component from a scoped style, use `:global()` on the part you want to leak:

```astro
<style>
  .wrapper :global(p) {
    margin-block: 1rem;
  }
</style>
```

## Dynamic classes

`class:list` combines strings, arrays and conditional objects:

```astro
---
const { active } = Astro.props;
---
<button class:list={['btn', { 'btn-active': active }]}>Click</button>
```

## Passing variables to CSS

Use `define:vars` to hand frontmatter values to a style block:

```astro
---
const accent = '#f97316';
---
<p class="note">Hello</p>
<style define:vars={{ accent }}>
  .note { color: var(--accent); }
</style>
```

## Tailwind CSS

Astro works with Tailwind v4 through a Vite plugin. Install it and register the plugin:

```bash
npm install tailwindcss @tailwindcss/vite
```

```js
// astro.config.mjs
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  vite: { plugins: [tailwindcss()] },
});
```

```css
/* src/styles/global.css */
@import 'tailwindcss';
```

Import that stylesheet in your layout, then use utility classes anywhere:

```astro
<button class="rounded-lg bg-violet-600 px-4 py-2 font-semibold text-white hover:bg-violet-500">
  Sign up
</button>
```

> **This site uses exactly that setup**, with CSS variables holding the colour palette.

## Key takeaways

- `<style>` is scoped by default; add `is:global` or import a CSS file for global rules.
- `class:list` and `define:vars` bridge your data and your CSS.
- Tailwind slots in through a Vite plugin and a single `@import`.
