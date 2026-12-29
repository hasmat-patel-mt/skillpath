---
title: "Getting hired: from HTML developer to forward deployed engineer"
description: "Prepare for case, coding and customer rounds, honestly placed."
order: 15
minutes: 21
level: "Intermediate"
quiz:
  - question: "A case interview gives a vague problem. What comes first?"
    options: ["Questions about the goal and the users", "A diagram of the services you would use", "An estimate of the number of weeks"]
    answer: 0
    explain: "The round tests whether you find the real problem before designing."
  - question: "What is often needed before an FDE role?"
    options: ["Some experience shipping software that others use", "A computer science degree from a university", "Experience managing a team of engineers"]
    answer: 0
    explain: "You work alone on live systems, so employers look for shipped work."
  - question: "In a role play, the customer asks for a feature you cannot promise. What do you say?"
    options: ["What you will find out, and by when", "That it will certainly be in the next release", "That it is not your responsibility"]
    answer: 0
    explain: "Trust comes from commitments you keep."
task: "Out loud, in ten minutes: a clinic says too many patients miss appointments. How would you approach it?"
solution: |
  1. Clarify: how many miss, what it costs, what counts as success.
  2. People: patients, reception, clinicians, whoever owns the records.
  3. Now: how are reminders sent, and why do people say they miss?
  4. Data: what exists, how reliable, what may be used.
  5. First slice: one clinic, reminders with a reply to reschedule.
  6. Measure: missed rate before and after, against a clinic without it.
  7. Risks: consent, wrong numbers, private details in a message.
---

## Be realistic about the step

Forward deployed engineering is rarely a first engineering job. A common route is HTML developer, then software or AI engineer for a while, then FDE. If you already handle clients directly and ship applications, you may be able to move sooner.

## What you bring

- Years of turning a client's vague wishes into something real.
- Fixing things calmly when a deadline is close.
- Interfaces that ordinary people can use without training.

Prepare a true story for each.

## The usual rounds

| Round | What it tests | Prepare by |
|---|---|---|
| Case or decomposition | Breaking a vague problem into a first release | Practising the method in the task below |
| Coding | Parsing and joining untidy data, calling APIs | Messy CSV and JSON exercises |
| Customer role play | Listening, clarifying, saying no well | Practising with a friend who is difficult on purpose |
| Past work | Ownership and honesty | Stories with a number in them |

Names and order differ between companies. Ask the recruiter what each round involves.

## Questions to ask them

- How much of a normal week is writing code?
- How long does one customer engagement last?
- How much travel is there?
- What happens to what you build after you leave?

The answers vary widely, and they tell you what the job really is.

## Worked example

A short answer to “use AI to speed up our claims”:

```text
Ask:      which step is slow, who does it, how often?
Slice:    one policy type, two users, a person checks every answer
Measure:  minutes per claim, before and after
Risk:     can we read the policy documents at all? Test that first.
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Naming a technology first | Ask about the work. |
| A large first release | Cut to one path. |
| No story with a number | Prepare one. |

## Key takeaways

- Show a real engagement, not only an app.
- In a case round, ask before you design.
- Build shipping experience first if you lack it.
