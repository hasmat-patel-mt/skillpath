---
title: "Designing for every screen"
description: "Plan layouts that adapt from phones to wide monitors."
order: 7
minutes: 13
level: "Beginner"
quiz:
  - question: "What does mobile-first mean?"
    options: ["Start with the small screen, then add space","Only make a phone app","Design desktop and hide the rest"]
    answer: 0
    explain: "It forces you to choose what matters."
  - question: "Where should breakpoints go?"
    options: ["Where the layout starts to break","At one phone model's width only","Every 10 pixels"]
    answer: 0
    explain: "Content decides, not devices."
  - question: "What should a wide table do on a phone?"
    options: ["Scroll in its own area or become stacked cards","Shrink to 6px text","Push the whole page sideways"]
    answer: 0
    explain: "The page itself should not scroll sideways."
task: "Draw one product page at 360px, 768px and 1280px. Note what moves and why."
solution: |
  360: image, title, price, button, details (one column)
  768: image beside title and price
  1280: image, details, sticky buy box (three columns)
---

One design has to work at any width.

## Approach

Start narrow. Decide the reading order first, then use extra space to show things side by side.

## What changes

Columns, navigation, image crops and type size. Touch targets stay generous: WCAG 2.2 AA asks for at least **24 by 24** CSS pixels, and about 44 is more comfortable.

## Worked example

A menu grid that needs no breakpoints:

```css
/* one column on a phone; more as there is room */
.menu {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 16rem), 1fr));
}
.menu img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; }
.menu button { min-height: 2.75rem; }
```

In a test it showed one column at 360 pixels and three at 900.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Designing only the desktop | Start narrow. |
| Hiding things on phones | If it matters, keep it. |
| Tiny tap targets | Make them about 44 pixels high. |

## Key takeaways

- Small screen first.
- Break where the content breaks.
- Check in a real browser, not only the design tool.
