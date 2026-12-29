---
title: "System design basics"
description: "Choose the simplest shape that meets the real needs."
order: 9
minutes: 14
level: "Intermediate"
quiz:
  - question: "What should come first in a design?"
    options: ["The needs and the expected load", "The list of services to split into", "The most popular database this year"]
    answer: 0
    explain: "Without them there is no way to judge a choice."
  - question: "Why put slow work on a queue?"
    options: ["The user need not wait for it", "The work then costs nothing", "Queued work can never fail"]
    answer: 0
    explain: "The request returns quickly and a worker does the job, with retries."
  - question: "What is the main risk of a cache?"
    options: ["It can serve out of date data", "It makes every read slower", "It deletes the original data"]
    answer: 0
    explain: "Decide how stale is acceptable and how entries are cleared."
task: "Sketch a design for a service that resizes uploaded photos. Show the request, the storage, the slow work and what happens if resizing fails."
solution: |
  Browser -> API: saves the file to object storage, records "pending",
  adds a job to a queue, returns at once.
  Worker: takes the job, resizes, saves, marks "ready".
  Failure: retry a few times, then mark "failed", alert, and show the
  user a message. Running a job twice must be harmless.
---

Design is deciding what the parts are and how they talk, before that is expensive to change.

## Start with questions

- Who uses it, and how often?
- How much data, now and in a year?
- What happens if it is down for an hour?
- What must never be lost or seen by the wrong person?

## A shape that goes far

```text
browser -> application -> database
                       -> queue -> worker
                       -> file storage
```

One application and one database serve most products well. Split only when you can name the problem the split solves: every new network call is something else that can fail.

## Common tools

| Problem | Tool | Cost |
|---|---|---|
| Slow reads | Index, then cache | Staleness |
| Slow work | Queue and worker | Harder to follow |
| Too much traffic | More copies behind a load balancer | State must be shared |

## Write it down

A one-page note with the needs, the choice and the options you rejected saves the next person weeks.

## Worked example

A one-page design for the request tracker in the capstone:

```text
Users:     40 staff, 2 admins. About 20 requests a day.
Must:      nobody sees another person's requests
Down 1 h:  people phone instead. Annoying, not serious.
Choice:    one app and one database
Rejected:  separate services (no problem they would solve here)
Later:     a queue, if email sending makes saving slow
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Drawing boxes before asking | Start with the questions. |
| Designing for a million users | Design for the real number, and note what would change it. |
| No record of what you rejected | Write it down. |

## Key takeaways

- Needs before technology.
- Simple until a measured reason.
- Assume each network call can fail.
