---
title: "Variables and design tokens"
description: "Named values that design and code can share."
order: 8
section: "Module 3: A small design system"
minutes: 15
level: "Intermediate"
quiz:
  - question: "Which is a variable type in Figma?"
    options: ["Color","Database","Stylesheet"]
    answer: 0
    explain: "Also number, string, boolean, timing and easing."
  - question: "What are modes for?"
    options: ["Different values for the same names, such as light and dark","Faster export","Passwords"]
    answer: 0
    explain: "The number of modes depends on your plan."
  - question: "What is an alias?"
    options: ["A variable that points to another of the same type","A second account","A hidden layer"]
    answer: 0
    explain: "This is how semantic tokens are built."
task: "Make a colour collection with raw colours and purpose names that point to them."
solution: |
  Raw: berry-600, ink-900, cream-50
  Purpose: color-action -> berry-600
           color-text -> ink-900
           color-surface -> cream-50
---

A **variable** is a named value. Variables live in **collections**, and a collection can have **modes**.

The types are color, number, string, boolean, timing and easing. Number variables can set padding, gap, radius and even min and max width.

The same idea in code:

```css
:root {
  --berry-600: #9b2c4a;
  --color-action: var(--berry-600);
  --space-3: 1rem;
}
```

## Worked example

Two modes, one set of names. Save as `modes.html`:

```html
<!doctype html>
<style>
  :root { --berry-600: #9b2c4a; --berry-200: #e8a0b2; --ink: #1f2937; --white: #fff; }
  :root { --color-action: var(--berry-600); --color-surface: var(--white); --color-text: var(--ink); }
  /* the second mode: the same names, other values */
  [data-mode='dark'] { --color-action: var(--berry-200); --color-surface: var(--ink); --color-text: var(--white); }
  div { padding: 1rem; background: var(--color-surface); color: var(--color-text); }
  a { color: var(--color-action); }
</style>
<div data-mode="light"><a href="#">Book a place</a></div>
<div data-mode="dark"><a href="#">Book a place</a></div>
```

In Figma, this is one collection with a Light and a Dark mode.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Using raw values in components | Use the purpose names. |
| A new name for dark mode | Same name, another value. |
| Not checking contrast in both | Check each mode. |

## Key takeaways

- Raw values first, purpose names on top.
- Use the same names in Figma and CSS.
- Plan limits apply to modes.
