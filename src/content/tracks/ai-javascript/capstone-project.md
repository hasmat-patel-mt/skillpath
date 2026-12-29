---
title: "Capstone: a document assistant"
description: "Put the parts together and deploy it."
order: 15
minutes: 14
level: "Intermediate"
quiz:
  - question: "What makes a project convincing?"
    options: ["It is live and you can show how well it works","It uses the most libraries","It has a long name"]
    answer: 0
    explain: "Include your test results."
  - question: "What data should a practice project use?"
    options: ["Public or made-up data","A client's private files","Passwords"]
    answer: 0
    explain: "Never publish private data."
  - question: "What belongs in the README?"
    options: ["Problem, choices, test results and cost per question","Only the install command","Your API key"]
    answer: 0
    explain: "It shows how you think."
task: "Build it in Next.js or Astro: chat screen, streaming route, answers with sources, 20 test cases and a spending limit."
solution: |
  Checklist
  - Answers name their source
  - Says when it does not know
  - Loading, error and empty states
  - 20 test cases with a pass rate
  - Deployed with a rate limit
---

Choose a set of public documents, such as the docs of a tool you know.

## Order of work

1. One model call
2. Streaming chat screen
3. Retrieval and sources
4. Tests
5. Limits and deployment

## Worked example

Give each step a way to know it is finished:

| Step | Done when |
|---|---|
| One model call | It answers, and a refusal shows a message |
| Chat screen | Words stream, and it works with a keyboard |
| Retrieval | Every answer names its source |
| Tests | Ten questions run with one command |
| Limits and deploy | A stranger can use it, and cannot overspend |

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Building all features at once | Finish one step. |
| Deploying with no limit | Add the guard first. |
| No README | Say what it does and how to run it. |

## Key takeaways

- Finish something small.
- Measure it.
- Write down what went wrong and what you changed.
