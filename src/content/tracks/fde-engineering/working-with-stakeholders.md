---
title: "Working with stakeholders"
description: "Keep trust by being clear, early and specific."
order: 9
minutes: 11
quiz:
  - question: "You will miss a date. When should you say so?"
    options: ["As soon as you believe it, with options", "On the day, once you are completely sure", "After it, together with the finished work"]
    answer: 0
    explain: "Early news leaves the customer room to adjust."
  - question: "What makes a weekly update useful?"
    options: ["What changed, what is next and what you need", "A full list of commits from the past week", "Reassurance that everything is on track"]
    answer: 0
    explain: "Readers need decisions and asks, not activity."
  - question: "A user says the tool is useless. What is the best reply?"
    options: ["Ask to see the case that went wrong", "Explain how much work has gone into it", "Point to the scope they signed off"]
    answer: 0
    explain: "A concrete failing case can be fixed. A debate cannot."
task: "Write a five-line update for a week in which the data access arrived late and the pilot moves by one week."
solution: |
  Status: pilot moves from 3 to 10 March.
  Why: database access arrived Thursday, not Monday.
  Done: email parsing works on 180 of 200 past orders.
  Next: connect to the test database; review the 20 failures.
  Need from you: a clerk for one hour on Tuesday.
---

Half the job is making sure nobody is surprised.

## Say it plainly

- Lead with the status, then the reason.
- Use their words, not yours: "orders", not "payloads".
- Separate what you know, what you think and what you will check.

## Show work often

A rough version on Tuesday gets better feedback than a polished one next month. Let real users drive it while you watch and stay quiet.

## When people disagree

The buyer wants reporting; the users want speed. Do not settle it in code. Put both in front of whoever owns the outcome, with the cost of each, and write down the decision.

## Protect the relationship and your team

Do not promise features your company does not have. "I will find out and tell you by Friday" is a good answer, if Friday's reply arrives.

## Worked example

A weekly update that surprises nobody:

```text
Status:      on track for the pilot, one risk
Done:        it reads orders from your test database
Next:        the screen for two clerks, by Friday
I need:      the price list. Without it by Wednesday, the pilot moves a week.
I know:      12 of 200 test orders have no date
I think:     they come from the old import
I will check with your operations lead on Monday
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Bad news at the end of a long message | Put it first. |
| “Nearly done” | Say what works today. |
| Silence when stuck | Say what you need and by when. |

## Key takeaways

- Bad news early, with options.
- Updates list decisions and asks.
- Write decisions down.
