---
title: "Interface design and states"
description: "Design components for every situation they meet."
order: 12
minutes: 13
level: "Intermediate"
quiz:
  - question: "Which states should a list screen design?"
    options: ["Loading, empty, error and full","Full with perfect data only","Hover and the company logo"]
    answer: 0
    explain: "Users meet all of them."
  - question: "What is a design token?"
    options: ["A named value such as a colour or space","A password used to open a design file","A reward given for finishing a screen"]
    answer: 0
    explain: "Design and code can share the same names."
  - question: "Why follow a familiar pattern?"
    options: ["People already know how it works","It removes the need for testing","It is the only legal choice"]
    answer: 0
    explain: "Invent only where it helps the user."
task: "Design one button and one input in every state: default, hover, focus, active, disabled, loading and error."
solution: |
  Focus must be visible. Disabled controls should explain why when possible.
---

A screen is not one picture. It is many situations.

## States to design

| Situation | Show |
|---|---|
| Nothing yet | What this is and what to do first |
| Loading | That work is happening |
| Error | What went wrong and how to fix it |
| Success | What happened and what is next |
| Too much | Search, filters or pages |

## Components and patterns

A **component** is a reusable part such as a button. A **pattern** is a proven way to do a task, such as a step by step checkout.

## Tokens

```css
:root { --colour-action: #2358da; --space-2: 0.5rem; --radius: 8px; }
```

Name values once, and use the same names in design files and code.

## Key takeaways

- Design the empty and error states early.
- Reuse components.
- Share tokens with developers.
