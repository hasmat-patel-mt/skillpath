---
title: "From design to HTML and CSS"
description: "Build it the way a developer should."
order: 14
section: "Module 5: Build it"
minutes: 18
level: "Intermediate"
quiz:
  - question: "What should come first in code?"
    options: ["Meaningful HTML structure","Exact pixel positions","Animations"]
    answer: 0
    explain: "Semantics, then layout, then detail."
  - question: "What replaces repeated values?"
    options: ["CSS custom properties from your variables","Copying hex codes everywhere","Images of text"]
    answer: 0
    explain: "Same names as the design."
  - question: "The design uses a fixed 1200px frame. What do you write?"
    options: ["A flexible layout with a max width","width: 1200px on everything","Absolute positions"]
    answer: 0
    explain: "The browser can be any width."
task: "Build your card component in HTML and CSS using your token names, then compare it with the design."
solution: |
  <article class="card">
    <img src="..." alt="...">
    <h3>Title</h3>
    <p>Summary</p>
    <a class="button" href="#">Read more</a>
  </article>
---

A design is a picture of one state. Your job is a page that works in all of them.

1. Write the HTML: what is it?
2. Add the tokens
3. Translate auto layout to flexbox and grid
4. Add states: hover, focus, disabled, empty
5. Compare at three widths

```css
.card {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  padding: var(--space-3);
  max-width: 22rem;
}
.card :focus-visible { outline: 2px solid var(--color-action); }
```

## Worked example

The whole card, from tokens to focus style. Save as `event.html`:

```html
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Cooking class</title>
<style>
  :root { --color-action: #9b2c4a; --color-text: #1f2937; --space-2: 0.5rem; --space-3: 1rem; --space-4: 1.5rem; --radius: 12px; }
  * { box-sizing: border-box; }
  body { margin: 0; padding: var(--space-3); font-family: system-ui, sans-serif; color: var(--color-text); background: #f3f4f6; }
  .card { display: flex; flex-wrap: wrap; gap: var(--space-4); max-width: 44rem; margin: auto; padding: var(--space-4); border-radius: var(--radius); background: #fff; }
  .picture { flex: 1 1 14rem; min-height: 10rem; border-radius: var(--radius); background: linear-gradient(135deg, #9b2c4a, #e8a0b2); }
  .details { display: flex; flex: 1 1 16rem; flex-direction: column; align-items: flex-start; gap: var(--space-2); }
  h1 { margin: 0; font-size: 1.5rem; }
  p { margin: 0; }
  .button { margin-top: var(--space-3); padding: 0.75rem 1.25rem; border: 0; border-radius: 8px; background: var(--color-action); color: #fff; font: 600 1rem system-ui, sans-serif; }
  .button:focus-visible { outline: 3px solid var(--color-text); outline-offset: 2px; }
</style>
<main class="card">
  <div class="picture" role="img" aria-label="Spices on a kitchen table"></div>
  <div class="details">
    <h1>Home cooking: five dals</h1>
    <p>Saturday 16 January, 10:00 to 13:00</p>
    <p>8 places. All ingredients included.</p>
    <button class="button">Book a place</button>
  </div>
</main>
```

![The finished event card with a picture on the left and the class title, date, places and a Book a place button on the right](./images/event-card.png)

In a test it stacked at 360 and 520 pixels and sat side by side at 800, with no sideways scroll.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Copying the screenshot with absolute positions | Use flex and grid. |
| A `div` as a button | Use `button`. |
| Comparing at one width | Compare at three. |

## Key takeaways

- Structure before style.
- Tokens, not magic numbers.
- Never use absolute positions to copy a screenshot.
