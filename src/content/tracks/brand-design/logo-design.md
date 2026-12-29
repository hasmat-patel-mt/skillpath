---
title: "Logo design"
description: "Sketch widely, then test hard."
order: 5
section: "Module 2: Direction and logo"
minutes: 14
level: "Intermediate"
quiz:
  - question: "What is a wordmark?"
    options: ["The name set in distinctive type","A picture without the name","A slogan on a poster"]
    answer: 0
    explain: "Often the clearest choice for a new business."
  - question: "Which test matters most?"
    options: ["It reads when tiny and in one colour","It has many gradients","It only works on black"]
    answer: 0
    explain: "Logos appear everywhere."
  - question: "Which format should the master logo be?"
    options: ["Vector, such as SVG or PDF","A small JPG","A screenshot"]
    answer: 0
    explain: "It scales without blurring."
task: "Sketch thirty ideas, refine three in vector, and test each at 24 pixels and in black only."
solution: |
  Kept: wordmark with a notched letter
  Failed small: detailed wheat drawing
---

Start on paper. Types: wordmark, lettermark, symbol, or a symbol with the name.

## Refine

- Draw in vector
- Balance by eye, not only by grid
- Make horizontal and stacked versions
- Test small, large, one colour, on photos

## Worked example

A first vector draft: a flower from five circles, and the name. Save as `logo.svg`:

```html
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 80" role="img" aria-label="Marigold bakery">
  <g fill="#b45309">
    <circle cx="40" cy="22" r="11"/><circle cx="57" cy="34" r="11"/><circle cx="51" cy="54" r="11"/>
    <circle cx="29" cy="54" r="11"/><circle cx="23" cy="34" r="11"/>
  </g>
  <circle cx="40" cy="40" r="11" fill="#fef3c7"/>
  <text x="82" y="44" font-family="Georgia, serif" font-size="36" font-weight="700" fill="#3f2a14">marigold</text>
  <text x="84" y="66" font-family="system-ui, sans-serif" font-size="14" letter-spacing="4" fill="#3f2a14">BAKERY</text>
</svg>
```

It is a draft. Draw your own, try it at 24 pixels and in one colour, and search for similar marks before showing it. The live text would be converted to shapes for delivery.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Thin details | Test very small. |
| A logo that needs its colours | It must work in one. |
| Text that depends on an installed font | Outline it for delivery. |

## Key takeaways

- Simple survives.
- Ideas first, polish later.
- Search for similar marks before presenting.
