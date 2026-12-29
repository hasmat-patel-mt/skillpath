---
title: "Capstone: a team request tracker"
description: "One complete application that you can show and defend in an interview."
order: 12
minutes: 36
level: "Intermediate"
quiz:
  - question: "What makes a portfolio project convincing?"
    options: ["It runs, has tests and you can explain each choice", "It uses as many libraries as possible", "It copies the look of a well known product"]
    answer: 0
    explain: "Interviewers open the code and ask why."
  - question: "An AI assistant wrote part of your project. What must you be able to do?"
    options: ["Explain it, test it and change it yourself", "Show the prompts that produced it", "Remove every line that it wrote"]
    answer: 0
    explain: "You answer for what you ship, and you will be asked about it."
  - question: "Why include what you would do next?"
    options: ["It shows you can judge your own work", "It makes the project look unfinished", "It lets you skip the tests for now"]
    answer: 0
    explain: "Knowing the limits of what you built is a sign of experience."
task: "Build the tracker. Then ask someone to follow your README on their own computer and write down every place they get stuck."
solution: |
  A README that works:
    What it is     one paragraph and a screenshot
    Live version   the address, and a demo account with made-up data
    Run it         the exact commands, from a fresh clone
    Test it        npm test
    Decisions      two or three choices and what you rejected
    Limits         what is missing and what you would do next
---

Build a place where a team files requests ("the laptop is broken", "I need access") and follows them to done. It is small enough to finish and large enough to use everything so far.

## Must have

- Sign-in, with each person seeing only their own requests.
- An admin who sees all of them and changes the status.
- A database, with a query that joins two tables.
- A React front end with loading, empty and failure states.
- Input checked on the server, and parameterised queries.
- Tests for the rules that matter, especially "I cannot read your request".
- Tests that run on every push, and a deployed version anyone can open.

## Where your experience should show

As a senior HTML developer you can make this better than most junior portfolios:

- It passes an accessibility check with keyboard and screen reader.
- It works at phone width.
- It stays fast on a slow connection, and you can show the measurement.
- The empty and error messages tell people what to do.

## Score yourself

| Question | Ready when |
|---|---|
| Can a stranger run it? | Yes, from the README alone |
| Can one user read another's data? | No, and a test proves it |
| Does a broken test block a release? | Yes |
| Can you add a feature live in 30 minutes? | Yes, while talking through it |
| Can you say why you chose the database? | Yes, with an alternative |

Practise the fourth one. Many interviews are exactly that.

## Worked example

Write the most important test before the screens:

```text
Given  Asha has filed a request
When   Ravi asks for it by its number
Then   Ravi gets 404
And    the admin can still read it
```

The testing lesson shows the same idea as working code.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Screens before rules | Build and test the rules first. |
| Admin as a hidden button | Check the role on the server. |
| No deployed version | Release early, even when small. |

## Key takeaways

- Finished and small beats large and half done.
- Proof matters: tests, a live address, measurements.
- Know every line well enough to change it.
