---
title: "Boxes, layout and classes"
description: "Build clean structure you can maintain."
order: 2
section: "Module 1: Foundations"
minutes: 15
level: "Beginner"
quiz:
  - question: "What is a class in Webflow?"
    options: ["A named set of styles you can reuse","A lesson","A file type"]
    answer: 0
    explain: "The same idea as CSS classes."
  - question: "What does a combo class do?"
    options: ["Adds a variation on top of a base class","Deletes styles","Uploads images"]
    answer: 0
    explain: "Such as button plus secondary."
  - question: "Which layout tools are available?"
    options: ["Flexbox and grid","Only tables","Only floats"]
    answer: 0
    explain: "Use them as in CSS."
task: "Build a card grid using a base class and one variation."
solution: |
  card, card is-featured; grid with three columns
---

The **Navigator** is your DOM tree and the **Style panel** is your CSS. Name classes by purpose and reuse them. Set colours and spacing as variables where you can.

## Worked example

Names that still make sense next month:

| Weak name | Better |
|---|---|
| `Div Block 14` | `card` |
| `blue-big-text` | `section-title` |
| `Button 3` | `button` with a combo class `is-secondary` |

In CSS, a combo class is two classes together:

```css
.button { padding: 0.75rem 1.5rem; border-radius: 0.5rem; }
.button.is-secondary { background: transparent; border: 1px solid; }
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Default names | Rename as you build. |
| Styling the same thing twice | Reuse the class. |
| Deep nesting of blocks | Remove boxes that do nothing. |

## Key takeaways

- Semantic elements first.
- Few, well named classes.
- Do not style each element by hand.
