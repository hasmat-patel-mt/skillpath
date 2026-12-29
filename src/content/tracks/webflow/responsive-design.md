---
title: "Responsive pages"
description: "Work from the large view down and check small screens."
order: 3
section: "Module 1: Foundations"
minutes: 14
level: "Beginner"
quiz:
  - question: "How do Webflow's breakpoints behave by default?"
    options: ["Styles set on desktop cascade to smaller views","Each view starts empty","Only phones work"]
    answer: 0
    explain: "Override where a layout breaks."
  - question: "What should you never see on a phone?"
    options: ["The whole page scrolling sideways","A menu button","Large text"]
    answer: 0
    explain: "Find the wide element."
  - question: "Where should you test?"
    options: ["On real devices too","Only on the canvas","Nowhere"]
    answer: 0
    explain: "Real phones show real problems."
task: "Make your card grid work at every breakpoint."
solution: |
  Three columns, two on tablet, one on mobile portrait
---

The base view is desktop. Changes there flow to tablet and mobile unless you override them. Use flexible units and wrapping before adding overrides.

## Worked example

The default breakpoints below desktop:

| Breakpoint | Applies at |
|---|---|
| Tablet | 991px and below |
| Mobile landscape | 767px and below |
| Mobile portrait | 479px and below |

A grid that wraps by itself needs fewer overrides. Practise it as `grid.html`, then add the same CSS in custom code:

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  .card-grid { display: grid; gap: 1.5rem; grid-template-columns: repeat(auto-fit, minmax(min(16rem, 100%), 1fr)); }
</style>

<div class="card-grid">
  <div class="card">Design</div>
  <div class="card">Build</div>
  <div class="card">Support</div>
</div>
```

Chrome shows 1, 2 and 3 columns at 360, 700 and 1200px.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Changing desktop to fix a phone | Change the smaller breakpoint. |
| Fixed widths and heights | Let boxes grow. |
| Checking only the canvas | Test a real phone. |

## Key takeaways

- Fewer overrides, fewer bugs.
- Check the in-between widths.
- Images need sensible sizes.
