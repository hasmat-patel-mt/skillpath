---
title: "Scoping a first slice"
description: "Pick something small that is real, useful and finished."
order: 3
minutes: 11
quiz:
  - question: "What makes a good first release?"
    options: ["One narrow path that works end to end", "Every screen, with no data behind them", "The hardest part, finished on its own"]
    answer: 0
    explain: "An end-to-end slice finds access, data and workflow problems early."
  - question: "Why write down what is out of scope?"
    options: ["So disagreements surface before building", "So the contract becomes much longer", "So users cannot request any changes"]
    answer: 0
    explain: "A written list turns silent assumptions into a conversation."
  - question: "Which belongs in a success criterion?"
    options: ["A number and the date it is checked", "The framework that will be used", "The count of features to be shipped"]
    answer: 0
    explain: "Success is about the customer's measure, not your output."
task: "Write a one-page scope for the problem from your last interview: users, the single path, what is out, success measure, risks and what you need from them."
solution: |
  Users: two order clerks
  Path: email order -> fields filled in -> clerk checks -> saved
  Out: phone orders, returns, editing old orders
  Success: median time per order under 2 minutes by 31 March (now 6)
  Risks: orders attached as scans; no test copy of the stock system
  Need: 200 past orders, a test login, one clerk for 1 hour a week
---

A first slice is the smallest thing a real user can use to do real work.

## Cut down, not across

Do not build all the screens first and connect them later. Pick **one kind of case** and take it from input to result. For claims, that might be one policy type, for two users, with a person checking every answer.

## The one-page scope

| Section | Content |
|---|---|
| Problem | Two sentences the customer agreed with |
| First path | The single route that will work |
| Out of scope | What you are deliberately not doing |
| Success | One or two numbers, and when you check them |
| Risks | What could stop this |
| Needed from them | Data, access, people, by date |

## Sequence by risk

Do the thing most likely to kill the project first. If nobody knows whether their system can be read at all, find out in week one, not after the interface is polished.

## Changing the plan

Requests will arrive. Add them to the list, say what they would push out, and let the customer choose. "Yes, and here is what moves" keeps trust better than a silent yes.

## Worked example

The one-page scope, filled in:

```text
Problem:        staff spend 20 minutes a claim finding policy wording
First path:     home policies only, two clerks, a person checks each answer
Out of scope:   other policy types, sending letters
Success:        under 10 minutes a claim, checked after four weeks
Risks:          we may not be able to read the old documents
Needed:         50 sample policies and a test login, by Friday week
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| No “out of scope” line | Write what you will not do. |
| Screens first, data later | Test the riskiest part first. |
| Success with no number | Agree one. |

## Key takeaways

- One complete path beats ten half ones.
- Write down what is out.
- Test the biggest risk first.
