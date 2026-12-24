---
title: View transitions
description: Animate between pages and keep elements alive while navigating.
module: building
order: 4
minutes: 9
level: Intermediate
quiz:
  - question: What turns on Astro's client-side router?
    options:
      - The ClientRouter component in the head
      - A transitions option added to package.json
      - Renaming each page file to end in .spa.astro
      - Nothing, because it is always switched on by default
    answer: 0
  - question: What does transition:name do?
    options:
      - Renames the page file
      - Pairs elements across the old and new page
      - Sets the browser tab title while navigating
      - Creates a CSS class you can style yourself
    answer: 1
  - question: With ClientRouter, when should you run setup code that must work after every navigation?
    options:
      - At the top of a bundled script, once
      - Inside an astro:page-load listener
      - In the frontmatter
      - In the Astro config
    answer: 1
    explain: Bundled scripts run only once. The astro:page-load event fires after each navigation.
---

Normally, clicking a link throws the whole page away and loads a new one. **View transitions** animate from the old page to the new one, so the change feels smooth.

## The browser's own way

Modern browsers can do a simple fade between two pages of your site with a few lines of CSS in your global stylesheet, and no JavaScript:

```css
@view-transition {
  navigation: auto;
}
```

Browsers without support just load the page as usual. Start here if a fade is all you want.

## Astro's ClientRouter

For more control, add the router to the `<head>` of your layout:

```astro
---
import { ClientRouter } from 'astro:transitions';
---

<head>
  <meta charset="utf-8" />
  <ClientRouter />
</head>
```

Astro now intercepts link clicks, fetches the next page and swaps it in with an animation. This also lets you keep elements alive between pages.

## Connect two elements

Give the same `transition:name` to an element on both pages, and it moves and resizes from one to the other:

```astro
<img src={post.cover} alt="" transition:name={`cover-${post.id}`} />
```

Each name may appear only once on a page.

## Choose the animation

```astro
---
import { slide } from 'astro:transitions';
---

<main transition:animate={slide({ duration: '0.3s' })}>
  <slot />
</main>
```

The built-in choices are `fade` (the default), `slide`, `initial` and `none`. Visitors who ask their system for reduced motion get the new page without the animation.

## Keep something running

`transition:persist` carries an element, or an island, over to the next page, such as an audio player that shouldn't stop:

```astro
<audio controls transition:persist="player" src="/music.mp3"></audio>
```

## Scripts need a new habit

With the router on, your scripts **don't run again** on every page. Put setup code in the `astro:page-load` event:

```astro
<script>
  document.addEventListener('astro:page-load', () => {
    document.querySelector('.menu-button')?.addEventListener('click', () => {
      document.querySelector('.menu')?.classList.toggle('open');
    });
  });
</script>
```

The router fires these events in order: `astro:before-preparation`, `astro:after-preparation`, `astro:before-swap`, `astro:after-swap`, `astro:page-load`.

To force a normal full load for one link, add `data-astro-reload`:

```html
<a href="/app/" data-astro-reload>Open the app</a>
```

Reference: [View transitions](https://docs.astro.build/en/guides/view-transitions/) in the Astro docs.

## Key takeaways

- A CSS rule is enough for a simple fade between pages.
- `<ClientRouter />` adds animated navigation with more control.
- `transition:name` pairs elements and `transition:persist` keeps them alive.
- With the router on, set up scripts inside `astro:page-load`.
