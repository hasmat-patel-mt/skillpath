---
title: "Motion and interaction"
description: "Small movement that helps, and respects the visitor."
order: 12
section: "Module 3: Build it"
minutes: 12
level: "Intermediate"
quiz:
  - question: "What should motion do?"
    options: ["Explain what changed","Delay the content","Hide the menu"]
    answer: 0
    explain: "If it explains nothing, remove it."
  - question: "Which setting must you respect?"
    options: ["Reduced motion","Screen brand","Time zone"]
    answer: 0
    explain: "Movement makes some people unwell."
  - question: "Must content be visible if the script fails?"
    options: ["Yes","No","Only on desktop"]
    answer: 0
    explain: "Do not hide text until an animation runs."
task: "Add one entrance animation and one hover state, and turn movement off for reduced motion."
solution: |
  .card { transition: translate .2s ease; }
  .card:hover { translate: 0 -4px; }
  @media (prefers-reduced-motion: reduce) { .card { transition: none; } }
---

Ask for one effect at a time and say how long it lasts. Prefer CSS over a library for simple things.

```css
@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; transition: none !important; }
}
```

## Worked example

One effect, for mouse and keyboard, that respects the reduced motion setting. Save as `card.html`:

```html
<style>
  .card { max-width: 20rem; padding: 1rem; border: 1px solid #ddd; transition: transform 200ms ease; }
  .card:hover, .card:focus-within { transform: translateY(-4px); }

  @media (prefers-reduced-motion: reduce) {
    .card { transition: none; }
    .card:hover, .card:focus-within { transform: none; }
  }
</style>

<article class="card">
  <h2>Vanilla candle</h2>
  <a href="#vanilla">See details</a>
</article>
```

In Chrome the card moves up 4px when the link has focus, and stays still with reduced motion.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| An effect only on hover | Add `:focus-within`. |
| Everything moves | Move what helps. |
| No reduced motion rule | Add it, and test it. |

## Key takeaways

- Less is usually better.
- Around 150 to 300 ms for interface changes.
- The page works without it.
