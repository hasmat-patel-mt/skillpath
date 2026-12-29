---
title: "Variables and design tokens"
description: "Named values that design and code can share."
order: 8
section: "Module 3: A small design system"
minutes: 12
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

## Key takeaways

- Raw values first, purpose names on top.
- Use the same names in Figma and CSS.
- Plan limits apply to modes.
