---
title: "CSS layout and responsive design"
description: "Use Grid and Flexbox so one page fits every screen."
order: 5
minutes: 14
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

## Key takeaways

- Grid for two directions, Flexbox for one.
- Fluid sizes before breakpoints.
- Query the container for reusable parts.
