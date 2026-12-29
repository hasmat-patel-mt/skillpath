---
title: "From design to HTML and CSS"
description: "Build it the way a developer should."
order: 14
section: "Module 5: Build it"
minutes: 12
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

## Key takeaways

- Structure before style.
- Tokens, not magic numbers.
- Never use absolute positions to copy a screenshot.
