---
title: "CSS layout and responsive design"
description: "Use Grid and Flexbox so one page fits every screen."
order: 5
minutes: 18
level: "Beginner"
quiz:
  - question: "When is Grid usually the better choice?"
    options: ["Rows and columns together", "A single line of buttons", "One centred word of text"]
    answer: 0
    explain: "Flexbox works in one direction, Grid in two."
  - question: "What does a container query respond to?"
    options: ["The size of a parent box", "The speed of the network", "The language of the user"]
    answer: 0
    explain: "A component can then adapt wherever you place it."
  - question: "Why avoid fixed widths in pixels for layout?"
    options: ["Content then overflows small screens", "Pixels are not allowed in CSS files", "The browser cannot draw the colours"]
    answer: 0
    explain: "Let boxes grow and shrink."
task: "Build a card grid that shows one column on a phone and three on a laptop without writing any media query."
solution: |
  .cards {
    display: grid;
    gap: 1rem;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 18rem), 1fr));
  }
---

Modern CSS lets the layout adapt with very little code.

## Flexbox and Grid

```css
/* one direction */
.toolbar { display: flex; flex-wrap: wrap; gap: 0.5rem; align-items: center; }

/* two directions, as many columns as fit */
.cards { display: grid; gap: 1rem; grid-template-columns: repeat(auto-fill, minmax(min(100%, 18rem), 1fr)); }
```

## Sizes that flex

```css
.page { width: min(70rem, 100% - 2rem); margin-inline: auto; }
h1 { font-size: clamp(1.75rem, 4vw, 3rem); }
img { max-width: 100%; height: auto; }
```

## Queries

```css
@media (min-width: 48rem) { .layout { grid-template-columns: 16rem 1fr; } }

.panel { container-type: inline-size; }
@container (min-width: 30rem) { .card { display: flex; } }
```

Start with the narrow layout and add to it. Test with long words, large text and no images.

## Worked example

Three room cards that fit any width. Save as `rooms.html` and resize the window:

```html
<!doctype html>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Rooms</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui, sans-serif; background: #f3f4f6; }
  .page { width: min(70rem, 100% - 2rem); margin-inline: auto; }
  h1 { font-size: clamp(1.5rem, 4vw, 2.5rem); }
  .cards { display: grid; gap: 1rem; grid-template-columns: repeat(auto-fill, minmax(min(100%, 16rem), 1fr)); padding: 0; list-style: none; }
  .card { container-type: inline-size; background: #fff; border-radius: 12px; }
  .card div { display: grid; gap: 0.75rem; padding: 1rem; }
  .card span { display: block; height: 6rem; border-radius: 8px; background: linear-gradient(135deg, #2358da, #8aa9f5); }
  /* the card changes shape by its own width, not the screen's */
  @container (min-width: 22rem) { .card div { grid-template-columns: 8rem 1fr; } }
</style>

<main class="page">
  <h1>Meeting rooms</h1>
  <ul class="cards">
    <li class="card"><div><span></span><p><strong>Atlas</strong><br>Up to 4 people, one screen</p></div></li>
    <li class="card"><div><span></span><p><strong>Banyan</strong><br>Up to 8 people, whiteboard</p></div></li>
    <li class="card"><div><span></span><p><strong>Cedar</strong><br>Up to 2 people, quiet corner</p></div></li>
  </ul>
</main>
```

![The same page at two widths. At 440 pixels each card shows its picture beside the text. At 900 pixels there are three cards with the picture above](./images/rooms-two-widths.png)

At 440 pixels there is one wide card per row, so the picture sits beside the text. At 900 there are three narrow ones, so it sits above. No screen-width query was needed for that.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Fixed widths in pixels | Use `min()`, `%` and `fr`. |
| A breakpoint for every phone | Let the content decide. |
| `100vw` causing sideways scroll | Use `100%`; the scrollbar takes part of `100vw`. |

## Key takeaways

- Grid for two directions, Flexbox for one.
- Fluid sizes before breakpoints.
- Query the container for reusable parts.
