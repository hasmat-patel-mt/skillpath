---
title: "Components and instances"
description: "Build once, reuse everywhere."
order: 9
section: "Module 3: A small design system"
minutes: 13
level: "Beginner"
quiz:
  - question: "What happens when you change a main component?"
    options: ["Its instances update","Nothing else changes","The file closes"]
    answer: 0
    explain: "That is the point of components."
  - question: "What is an override?"
    options: ["A change made to one instance","A deleted file","A new page"]
    answer: 0
    explain: "For example different button text."
  - question: "What is this closest to in code?"
    options: ["A reusable component with props","A global variable only","A server"]
    answer: 0
    explain: "One definition, many uses."
task: "Turn your button and card into components and place six cards."
solution: |
  Select card -> Create component (Ctrl Alt K, or Option Command K on Mac)
  Drag instances from Assets, change text per card
---

A **main component** is the definition. An **instance** is a use of it. Create one with **Ctrl Alt K** on Windows or **Option Command K** on Mac.

Change text or colour on an instance when needed. You can reset overrides, and detaching breaks the link, so do it rarely.

## Worked example

One definition, several uses, in code:

```js
const card = ({ title, when, places }) => `
  <article class="card">
    <h2>${title}</h2>
    <p>${when}</p>
    <p>${places} places</p>
  </article>`;
```

The properties you change on an instance are the arguments. Use this only with text you wrote yourself; set user text with `textContent`.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Detaching to change a colour | Override, or add a variant. |
| A component for one use | Wait for the second. |
| Main components scattered | Keep them together. |

## Key takeaways

- Component anything used twice.
- Keep main components together on their own page.
- Do not detach to solve a small problem.
