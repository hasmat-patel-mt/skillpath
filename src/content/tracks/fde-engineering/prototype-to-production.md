---
title: "From prototype to production"
description: "The demo was the easy part."
order: 8
minutes: 9
level: "Intermediate"
quiz:
  - question: "Why say clearly that a demo is a prototype?"
    options: ["Others may assume it is nearly ready", "Prototypes are not allowed to be shown", "It excuses any bugs found later on"]
    answer: 0
    explain: "A smooth demo hides the work on errors, access, scale and support."
  - question: "What is a good way to introduce a new tool to users?"
    options: ["Alongside the old way, with a few people", "For everyone on the same morning", "Without telling them, to get honest use"]
    answer: 0
    explain: "A small pilot finds problems while the old route still works."
  - question: "What should you have before going live?"
    options: ["A way to turn it off and carry on", "A promise that it will not fail", "Every requested feature finished"]
    answer: 0
    explain: "A rollback plan makes a failure an inconvenience instead of a crisis."
task: "Write a go-live checklist for your slice, including how you would notice it failing and how staff would work without it."
solution: |
  Errors and slow requests raise an alert to a named person
  Daily count of orders processed and rejected
  Clerks can switch to manual entry, and have practised once
  Access and secrets moved from personal accounts
  Pilot with two clerks for two weeks, review on a set date
---

A prototype shows an idea can work. Production means it keeps working when you are not in the room.

## What the demo left out

| Area | Question |
|---|---|
| Errors | What does the user see when a step fails? |
| Access | Who may see which records? |
| Load | What happens at month end? |
| Watching | Who finds out it broke, and how? |
| Fallback | How is the work done if it is off? |
| Cost | What does it cost per day at full use? |

## Release in steps

1. **Shadow**: it runs, but people do the work as before and you compare.
2. **Pilot**: a few users rely on it, with a person checking results.
3. **Widen**: more users, fewer checks, once the numbers hold.

For features that use a model, run your evals on the customer's own examples at each step.

## Do not leave shortcuts unlisted

Some shortcuts are fine for a pilot. Write each one down with what would force you to fix it.

## Key takeaways

- Label prototypes honestly.
- Shadow, pilot, then widen.
- Always have a way back.
