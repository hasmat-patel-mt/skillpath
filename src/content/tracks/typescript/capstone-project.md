---
title: "Capstone: type a small app"
description: "Convert a JavaScript project and keep it strict."
order: 17
minutes: 25
level: "Intermediate"
quiz:
  - question: "What should you convert first?"
    options: ["The data shapes and the edges","The longest comment in the code","The style sheet of the page"]
    answer: 0
    explain: "Types for data guide the rest."
  - question: "What shows good TypeScript work?"
    options: ["Strict mode with no any","The most complex types","A type on every variable"]
    answer: 0
    explain: "Clear and safe beats clever."
  - question: "How can you show that invalid states are impossible?"
    options: ["Use a discriminated union","Add more comments to it","Name variables very long"]
    answer: 0
    explain: "The compiler then enforces it."
task: "Convert a JavaScript project of yours, turn on strict and write what errors revealed real bugs."
solution: |
  1 rename one file  2 type the data  3 type functions  4 validate inputs  5 strict
---

Take a tracker or to-do app written in JavaScript and move it to TypeScript.

## Must have

- `strict` on and no `any`.
- A type for every piece of stored data.
- A discriminated union for loading, success and failure.
- Validation where data comes in.
- A type check that runs on every change.

## Then show

A short note with two bugs the types found, one type you simplified and one place you still assert, with the reason.

## Next

The [React course](/courses/react/) and the [Full stack course](/courses/full-stack/) both use TypeScript.

## Key takeaways

- Data first.
- Strict from the start.
- Explain your choices.
