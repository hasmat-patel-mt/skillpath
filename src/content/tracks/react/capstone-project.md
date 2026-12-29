---
title: "Capstone: a job application tracker"
description: "Build a complete app that you can show and explain."
order: 15
minutes: 32
level: "Intermediate"
quiz:
  - question: "What should you build first?"
    options: ["One path that works from start to end", "Every screen with no real behaviour", "The colour theme and the animations"]
    answer: 0
    explain: "A working path finds the hard problems early."
  - question: "What should your project notes explain?"
    options: ["The choices you made and why", "Every line of code in order", "Only the names of the libraries"]
    answer: 0
    explain: "Interviewers ask why, not only what."
  - question: "How should you treat code written by an AI tool?"
    options: ["Read it, test it and be able to explain it", "Keep it unchanged if the page loads", "Remove it from the project history"]
    answer: 0
    explain: "You are responsible for what you ship."
task: "Build the tracker, publish it, and write a short readme with a screenshot, how to run it, your choices and what you would do next."
solution: |
  Order of work
  1. Add and list applications (local state)
  2. Save them (localStorage through a custom hook)
  3. Detail screen and routes
  4. Edit, delete, filter by status
  5. Validation, empty and error states
  6. Tests for add, edit and delete
  7. Publish, then ask one person to try it
---

Build a small app that tracks job applications: company, role, status, date and notes.

## Must have

- Add, edit and delete an application.
- Filter by status, with the filter in the address.
- A screen for each application.
- Data that survives a refresh.
- Clear errors, empty states and loading states.
- It works with a keyboard and on a phone.
- At least three tests that you have seen fail.

## Stretch goals

- A real API and database.
- Sign-in, so each person sees only their own data.
- A chart of applications by status.
- An AI feature, such as summarising a job advert, with its own tests.

## Score yourself

| Check | Yes? |
|---|---|
| A stranger can use it without help | |
| You can explain every file | |
| Nothing breaks with very long text | |
| The readme says why, not only how | |

## Worked example

Start from the pieces you have:

```text
reducer.ts          add, move, remove (tested)
use-stored.ts       keeps the list after a reload
AddForm             with the checks from the forms lesson
Filter + list       from the lists lesson
use-hash.ts         one address for each status
Boundary            around anything that loads
```

## It is done when

1. A reload keeps the list
2. Each filter has its own address
3. A blank entry shows a message
4. It works with a keyboard and on a phone
5. The tests pass, and you have seen each one fail once

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Adding libraries before it works | Finish with plain React first. |
| One component of 300 lines | Split by job. |
| No empty or error state | Design them. |

## Key takeaways

- Finish something small.
- Show your reasoning.
- A published project beats a long list of courses.
