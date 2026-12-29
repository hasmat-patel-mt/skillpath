---
title: "Colour, type and effect styles"
description: "Reuse a look instead of repeating it."
order: 7
section: "Module 3: A small design system"
minutes: 12
level: "Beginner"
quiz:
  - question: "What is a text style for?"
    options: ["Reusing the same type settings","Writing page copy","Exporting images"]
    answer: 0
    explain: "Change it once, every use updates."
  - question: "Can a style be used inside another style?"
    options: ["No","Yes, always","Only on phones"]
    answer: 0
    explain: "Variables can be used inside styles instead."
  - question: "How many text styles does a small site usually need?"
    options: ["A handful","One for every layer","Over a hundred"]
    answer: 0
    explain: "A short scale stays consistent."
task: "Create five text styles and apply them to your card and navigation."
solution: |
  Title 32 / Heading 24 / Card title 20 / Body 16 / Small 14
---

A **style** saves a set of values: text settings, a colour or a shadow. Name them by job, such as *Body* or *Card shadow*, not by look.

Variables, in the next lesson, store single values and can be used inside styles.

## Worked example

Text styles become classes, named by job:

| Style | CSS |
|---|---|
| Heading | `.heading { font: 700 1.5rem/1.2 system-ui; }` |
| Body | `body { font: 400 1rem/1.5 system-ui; }` |
| Card shadow | `.card { box-shadow: 0 8px 24px rgb(0 0 0 / 0.1); }` |

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Styles named “Text 14” | Name by job. |
| Changing one layer away from its style | Change the style or make a new one. |
| A style used once | It may not need one. |

## Key takeaways

- Name by purpose.
- Fewer styles, more consistency.
- Never adjust one-off values without a reason.
