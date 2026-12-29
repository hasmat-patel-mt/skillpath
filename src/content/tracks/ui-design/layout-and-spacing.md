---
title: "Layout, spacing and hierarchy"
description: "Arrange a screen so the eye knows where to go."
order: 2
minutes: 14
level: "Beginner"
quiz:
  - question: "What does visual hierarchy do?"
    options: ["Shows what is most important first","Sorts files into folders","Makes every item the same size"]
    answer: 0
    explain: "Size, weight, colour and space guide the eye."
  - question: "Two items sit close together. What will people assume?"
    options: ["They belong together","They are unrelated","One is disabled"]
    answer: 0
    explain: "This is the law of proximity."
  - question: "Why use a spacing scale such as 4, 8, 16, 24, 32?"
    options: ["It keeps spacing consistent and quick to choose","Browsers only allow those numbers","It makes images smaller"]
    answer: 0
    explain: "Fewer choices, steadier layouts."
task: "Redesign a cluttered card (image, title, price, rating, two buttons) using only spacing, size and weight. No new colours."
solution: |
  Image
  16px
  Title (large, bold)
  4px   Rating (small)
  12px  Price (large)
  24px  [Primary button]  text link for the second action
---

Good layout answers three questions at a glance: what is this, what matters, what do I do next.

## Hierarchy

Make one thing clearly the most important. Use **size**, **weight**, **contrast** and **space**. If everything is bold, nothing is.

## Grouping

Related things go close together. Unrelated things get more space between them than inside them.

## Grids

A grid gives columns to line things up with. Twelve columns are common on desktop, four on phones. In CSS this is Grid and Flexbox, so you already know how it behaves.

## Worked example

The same order, before and after giving it an order and a spacing scale:

![Before: five equal lines and a small grey button. After: a bold title, the ready time, items with prices aligned right, a large total and a wide blue Pay button](./images/order-summary.png)

Save as `order.html` and change the spacing values:

```html
<!doctype html>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Order summary</title>
<style>
  :root { --space-1: 0.25rem; --space-2: 0.5rem; --space-3: 1rem; --space-4: 1.5rem; }
  * { box-sizing: border-box; }
  figure { margin: 0; }
  figcaption { margin-bottom: var(--space-2); font-weight: 700; }
  body { margin: 0; padding: var(--space-4); display: flex; flex-wrap: wrap; align-items: flex-start; gap: var(--space-4); font-family: system-ui, sans-serif; background: #f3f4f6; color: #1f2937; }
  article { width: 18rem; padding: var(--space-4); border-radius: 12px; background: #fff; }
  .flat * { margin: var(--space-2) 0; font: 400 0.95rem/1.4 system-ui, sans-serif; }
  .clear h2 { margin: 0 0 var(--space-1); font-size: 1.25rem; }
  .clear .when { margin: 0 0 var(--space-3); color: #4b5563; }
  .clear ul { margin: 0; padding: var(--space-3) 0; list-style: none; border-block: 1px solid #e5e7eb; }
  .clear li, .clear .total { display: flex; justify-content: space-between; padding: var(--space-1) 0; }
  .clear .total { margin: var(--space-3) 0; font-size: 1.25rem; font-weight: 700; }
  .clear button { width: 100%; padding: 0.75rem; border: 0; border-radius: 8px; background: #2358da; color: #fff; font: 600 1rem system-ui, sans-serif; }
</style>

<figure><figcaption>Before</figcaption>
<article class="flat">
  <p>Your order</p>
  <p>Ready at 12:30, counter 2</p>
  <p>Paneer wrap 120</p>
  <p>Lemon soda 40</p>
  <p>Total 160</p>
  <p><button>Pay</button></p>
</article>

</figure>
<figure><figcaption>After</figcaption>
<article class="clear">
  <h2>Your order</h2>
  <p class="when">Ready at 12:30, counter 2</p>
  <ul>
    <li><span>Paneer wrap</span><span>₹120</span></li>
    <li><span>Lemon soda</span><span>₹40</span></li>
  </ul>
  <p class="total"><span>Total</span><span>₹160</span></p>
  <button>Pay ₹160</button>
</article>
</figure>
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| The same space everywhere | Less space inside a group, more between groups. |
| Spacing by eye each time | Use a few fixed steps. |
| Numbers that do not line up | Align prices to the right. |

## Key takeaways

- One clear focal point per screen.
- Space groups better than boxes and lines.
- Stick to a spacing scale.
