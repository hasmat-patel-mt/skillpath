---
title: "What AI engineering with JavaScript is"
description: "Building apps that use AI models, with the web skills you already have."
order: 1
minutes: 10
quiz:
  - question: "What does an AI engineer mostly do?"
    options: ["Builds products around existing models","Trains large models from nothing","Designs computer chips"]
    answer: 0
    explain: "The model is one part; the product around it is the work."
  - question: "Where should the code that calls a model run?"
    options: ["On your server","In the visitor's browser","In a CSS file"]
    answer: 0
    explain: "Your key must stay secret."
  - question: "Which skill from web work matters most here?"
    options: ["Building interfaces and handling errors","Image compression","Choosing fonts"]
    answer: 0
    explain: "AI replies are slow and sometimes wrong. The interface has to cope."
task: "Name one chore in your own work that reads or writes text. Say what goes in, what should come out and how you would know it is right."
solution: |
  In: a client's email asking for a change
  Out: a task with a title, page and priority
  Right when: I would not need to edit it
---

You are not training models. You are building **apps that use them**: search over documents, assistants, form fillers, summaries.

## Where JavaScript fits

The whole path can be JavaScript or TypeScript: the screen, the server, the model call and the tests. Python leads in model training and data work, so learn to read a little of it later.

## What you need first

Basic JavaScript. If you are not there yet, take the JavaScript and TypeScript courses. React, Next.js and Astro have their own courses too.

## Worked example

One feature, “summarise a support email”, split into its parts:

| Part | What you write |
|---|---|
| Screen | A box to paste into and a place for the summary |
| Server | An address that accepts the email and keeps the key |
| Model call | A prompt and a check of the reply |
| Tests | Ten real emails and what each summary must mention |

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Thinking the model call is the whole app | Most of the code is around it. |
| Starting with a framework | Start with one call. |
| No way to judge the result | Decide what good means first. |

## Key takeaways

- Build around models, do not train them.
- Your interface skills are useful from day one.
- Always decide how you will judge the output.
