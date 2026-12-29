---
title: "Worked project: a lifestyle brand site"
description: "Let the mood carry the page without hiding the shop."
order: 16.2
section: "Module 5: Projects"
minutes: 17
level: "Intermediate"
quiz:
  - question: "Images are large and beautiful but the page is slow. What now?"
    options: ["Resize, compress and load later ones lazily","Keep it","Remove all text"]
    answer: 0
    explain: "Speed is part of the experience."
  - question: "What must never get lost in the mood?"
    options: ["How to see and buy the products","The grain effect","The long intro"]
    answer: 0
    explain: "People came for something."
  - question: "Where does the visual direction come from?"
    options: ["The brand's strategy and real products","Whatever is popular this week","The template"]
    answer: 0
    explain: "Express this brand."
task: "Build a home page for a small candle or clothing brand with a story, a collection and a clear route to buy."
solution: |
  Direction: quiet, natural light, generous space, serif
  Sections: hero photo, collection of four, maker story, care guide, stockists
---

**Brief:** a small maker sells candles. The site should feel like the shop.

## The thinking

Mood comes from photography, type, space and rhythm more than effects. Alternate large pictures with short text, and keep product names and prices plain.

## Build

A strong first image with real text over a calm area, a four item collection, the maker's story, and a footer with delivery and returns.

## Worked example

Four products as one, two or four columns, never three and a lonely one. Save as `shop.html`:

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  .collection { display: grid; gap: 1.5rem; grid-template-columns: 1fr; list-style: none; padding: 0; }
  @media (min-width: 36em) { .collection { grid-template-columns: repeat(2, 1fr); } }
  @media (min-width: 64em) { .collection { grid-template-columns: repeat(4, 1fr); } }
</style>

<ul class="collection">
  <li><h3>Vanilla</h3><p>$12</p></li>
  <li><h3>Cedar</h3><p>$14</p></li>
  <li><h3>Orange</h3><p>$12</p></li>
  <li><h3>Winter spice</h3><p>$18</p></li>
</ul>
```

Chrome shows 1, 2 and 4 columns at 360, 768 and 1200px.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Text over a busy part of a photo | Choose a calm area. |
| Prices hidden until hover | Show them. |
| Effects instead of good photos | Fix the photos first. |

## Key takeaways

- Real photos carry the brand.
- Keep navigation obvious.
- Check load time on a phone.
