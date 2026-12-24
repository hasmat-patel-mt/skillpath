---
title: Client-side scripts
description: Add behaviour with plain <script> tags, TypeScript and browser APIs.
module: interactivity
order: 2
minutes: 7
level: Intermediate
quiz:
  - question: What happens to a plain <script> tag inside an .astro component?
    options:
      - It runs on the server, and its output goes into the HTML
      - Astro bundles it and loads it once in the browser
      - It is removed unless the tag has a client directive on it
      - It is pasted into every copy of the component and runs each time
    answer: 1
  - question: How do you leave a script exactly as written, with no processing?
    options:
      - is:inline
      - raw
      - no-bundle
      - type="text"
    answer: 0
  - question: If a component appears three times on a page, how many times is its <script> included?
    options:
      - Three
      - Once
      - Zero
      - It depends on the framework
    answer: 1
    explain: Astro deduplicates it. So the script should loop over every instance with querySelectorAll rather than assume there's only one.
---

Not every interaction needs a framework. A theme toggle, a copy button or a menu are a few lines of JavaScript.

## The script tag

Add a `<script>` to any `.astro` component:

```astro
<button id="copy">Copy link</button>

<script>
  document.getElementById('copy')?.addEventListener('click', async () => {
    await navigator.clipboard.writeText(location.href);
    alert('Link copied!');
  });
</script>
```

Astro **processes** this script:

- It's bundled and minified.
- You can `import` modules and npm packages.
- You can write **TypeScript** with no setup.
- It is loaded as a module (deferred) and **only once**, even if the component is used many times.

## Importing modules

```astro
<script>
  import confetti from 'canvas-confetti';
  import { formatDate } from '../lib/dates';

  document.querySelector('#party')?.addEventListener('click', () => confetti());
</script>
```

## Handle multiple instances

Because the script is included once, loop over all the elements it should control:

```astro
<button class="like">♡</button>

<script>
  document.querySelectorAll<HTMLButtonElement>('.like').forEach((btn) => {
    btn.addEventListener('click', () => btn.classList.toggle('on'));
  });
</script>
```

This site's quiz and "Mark as complete" buttons use this pattern.

## Opting out of processing

Need the script verbatim, such as analytics snippets or a theme script that must run before first paint? Add `is:inline`:

```astro
<script is:inline>
  document.documentElement.dataset.theme =
    localStorage.getItem('theme') || 'light';
</script>
```

Inline scripts aren't bundled, can't `import`, and are repeated wherever the component appears.

## Passing server data to the browser

Frontmatter values don't exist in the browser. Pass them through `data-*` attributes or `define:vars`:

```astro
---
const total = 12;
---
<div id="stats" data-total={total}></div>

<script>
  const total = Number(document.getElementById('stats')?.dataset.total);
  console.log(`There are ${total} lessons`);
</script>
```

## Key takeaways

- Plain `<script>` is bundled, typed and deduplicated by Astro.
- Select all instances with `querySelectorAll`; don't assume there's one.
- Use `is:inline` to skip processing, and `data-*` attributes to pass server values down.
