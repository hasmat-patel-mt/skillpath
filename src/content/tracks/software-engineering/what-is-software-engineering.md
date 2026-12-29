---
title: "What software engineering is"
description: "Programming, plus everything needed to keep it working for years."
order: 1
minutes: 10
quiz:
  - question: "What separates software engineering from writing a script?"
    options: ["The code must be changed and run over time", "The code is written in a compiled language", "The code is longer than a thousand lines"]
    answer: 0
    explain: "Other people will change it, and users will depend on it."
  - question: "Which cost usually dominates a long-lived system?"
    options: ["Changing and maintaining it", "Typing the first version", "Choosing the programming language"]
    answer: 0
    explain: "Software is read and changed far more often than it is first written."
  - question: "Why ask about requirements before coding?"
    options: ["Building the wrong thing wastes all the work", "Code cannot be changed once it is written", "Editors need them to check the syntax"]
    answer: 0
    explain: "Well written code for the wrong problem has no value."
task: "Take a small program you wrote. List three things that would have to change if 1,000 strangers used it every day."
solution: |
  Example: a script that renames photos
  1. It overwrites files with the same name: needs a safe check.
  2. It crashes with no message on a locked file: needs error handling.
  3. Only I know how to run it: needs instructions and a release.
---

Programming is making a computer do something. Software engineering is doing that so it **keeps** working while requirements change, people join and leave, and users depend on it.

## The work

| Stage | What happens |
|---|---|
| Understand | Find out what is needed and why |
| Design | Choose how the pieces fit |
| Build | Write the code and its tests |
| Review | Another person reads it |
| Release | Get it to users safely |
| Operate | Watch it, fix it, improve it |

## Trade-offs, not right answers

Faster to build or easier to change? Cheaper or more reliable? Good engineers say which they chose and why.

## With AI tools

Assistants can write much of the code. You still decide what to build, check that it is right and answer for it when it breaks. The skills in this course are how you do that.

## Worked example

The same feature, as programming and as engineering:

| Request | “Let people save tasks” |
|---|---|
| Programming | It saves and lists tasks on my machine |
| Understand | Who saves? Who may read them? |
| Build and review | Tests, and another pair of eyes |
| Release | A way back if it fails |
| Operate | You hear about it when saving breaks |

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Starting to code before asking | Write the need in two sentences. |
| “It works on my machine” | Run it where users will. |
| No owner after release | Decide who watches it. |

## Key takeaways

- Code is changed far more than it is first written.
- Every design is a trade-off you should be able to explain.
- You are responsible for code you ship, whoever typed it.
