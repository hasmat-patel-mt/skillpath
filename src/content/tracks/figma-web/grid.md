---
title: "Grid layout"
description: "Rows and columns with auto layout."
order: 5
section: "Module 2: Layout"
minutes: 10
level: "Intermediate"
quiz:
  - question: "When is grid better than a single row or column?"
    options: ["When items line up in both directions","For one button","For a single line of text"]
    answer: 0
    explain: "Galleries, dashboards and card sets."
  - question: "What must a child be set to before it can span cells?"
    options: ["Fill container","Fixed","Hidden"]
    answer: 0
    explain: "Then set column span or row span."
  - question: "Which unit do Fill tracks use?"
    options: ["fr","px only","deg"]
    answer: 0
    explain: "The same idea as CSS grid."
task: "Design a 3 column gallery where the first item spans two columns."
solution: |
  Flow: Grid, 3 columns, rows auto, gap 16
  Item 1: Fill container, column span 2
---

Choose the **Grid** flow, then set the number of columns and rows. Rows can stay automatic.

```css
.gallery {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}
.gallery > :first-child { grid-column: span 2; }
```

Set gaps between rows and between columns separately when you need to. See [Figma's grid guide](https://help.figma.com/hc/en-us/articles/31289469907863).

## Key takeaways

- Grid for two directions, flex flows for one.
- Fill, then span.
- The CSS is close to what you see.
