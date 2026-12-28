---
title: "Design systems and tokens"
description: "Keep many screens consistent, in design and in code."
order: 11
minutes: 10
level: "Intermediate"
quiz:
  - question: "What is a design token?"
    options: ["A named design value such as a colour or spacing","A login key","A paid icon"]
    answer: 0
    explain: "Design and code can share the name."
  - question: "What belongs in a design system?"
    options: ["Components, tokens and rules for using them","Only a logo","Only meeting notes"]
    answer: 0
    explain: "The rules matter as much as the parts."
  - question: "Which token name ages best?"
    options: ["color-action","blue-2","nice-colour"]
    answer: 0
    explain: "Name by purpose, so the value can change."
task: "Turn your palette, spacing and type scale into named tokens, then write them as CSS custom properties."
solution: |
  :root {
    --color-action: #2358da;
    --color-text: #17191f;
    --space-3: 1rem;
    --font-size-body: 1rem;
  }
---

A **design system** is the shared set of parts and rules a team builds with.

## Tokens

Name values by purpose. In code they become CSS custom properties, so design and code stay in step.

## Start small

Colours, type, spacing, button, field and card. Add more only when a screen needs it.

## Key takeaways

- Name by purpose.
- Document when to use a component and when not to.
- A small system that is used beats a large one that is not.
