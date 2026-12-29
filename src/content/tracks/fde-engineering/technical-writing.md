---
title: "Technical writing that gets read"
description: "Short documents that let people decide and act without you."
order: 11
minutes: 11
level: "Beginner"
quiz:
  - question: "What should the first lines of an update contain?"
    options: ["The result and what you need from the reader", "A full history of everything you have tried", "The names of the libraries used in the code"]
    answer: 0
    explain: "Readers may stop early, so put what matters first."
  - question: "Why record a decision and its reason?"
    options: ["So others can judge it when things change", "So nobody is allowed to change it later", "So the project has more pages to show"]
    answer: 0
    explain: "Knowing why tells a later reader whether the reason still holds."
  - question: "What makes a runbook useful during a fault?"
    options: ["Exact steps with the expected results", "A long account of the system design", "General advice about staying calm"]
    answer: 0
    explain: "Someone under pressure needs commands to run and what they should see."
task: "Take a long message you once sent and rewrite it: result first, then what you need, then details. Cut it to half the length."
solution: |
  Before: Hi all, so this week I looked into the import job and tried a few things...
  After:  The import job is fixed and ran cleanly last night.
          I need: a test account by Friday to check the refund case.
          Cause: dates arrived in two formats.
---

Your writing stays after you have gone. A customer should be able to run the system from it.

## Lead with the point

1. What happened or what you recommend.
2. What you need, from whom, by when.
3. The details, for those who want them.

Use the reader's words. Replace a vague claim with a number or a fact: not "much faster" but "from 6 minutes to 2".

## Documents worth keeping

| Document | Answers |
|---|---|
| Scope | What are we building, and what are we not? |
| Decision record | What did we choose, and why? |
| Runbook | What do I do when it breaks? |
| Weekly update | What is done, next and stuck? |

## A decision record

```md
# Store orders in the customer's Postgres

Date: 2027-02-10
Decision: Write to their existing database, in a new schema.
Why: Their team already backs it up and knows it.
Rejected: A separate database, which nobody would own after handover.
Revisit if: Order volume grows beyond what it can handle.
```

## A runbook step

```md
If orders stop appearing:
1. Run `systemctl status orders.service`. Expect "active (running)".
2. If it is not running, read `journalctl -u orders.service -n 50`.
3. Call the on-call contact if the log shows a database error.
```

Ask someone who did not write it to follow it. Where they stop, fix the page.

## Worked example

The same message, before and after:

```text
Before:  We looked into the sync issues and made some improvements.
         Let us know your thoughts.

After:   Orders now appear within 2 minutes (it was 30). I need a yes by
         Thursday to switch it on for all clerks. Details are below.
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| History first | Result first. |
| Your team’s words | The reader’s words. |
| No date for the reply | Say by when. |

## Key takeaways

- Put the result first.
- Write down why, not only what.
- Test instructions on another person.
