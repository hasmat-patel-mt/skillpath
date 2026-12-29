---
title: "Getting hired: from HTML developer to AI engineer"
description: "What AI engineering interviews ask, and how your background helps."
order: 17
minutes: 20
level: "Intermediate"
quiz:
  - question: "An interviewer asks how you would improve a weak AI feature. Where do you start?"
    options: ["Read the failures and measure them", "Switch to the newest model", "Make the prompt much longer"]
    answer: 0
    explain: "Until you know how it fails, any change is a guess."
  - question: "Which role is a sensible first target from front-end work?"
    options: ["Product engineer on AI features", "Researcher training new models", "Head of an AI platform team"]
    answer: 0
    explain: "It uses your interface skill and builds on models that already exist."
  - question: "What should you never put in a portfolio?"
    options: ["A real client's documents or data", "Cases where your assistant failed", "The cost of running your project"]
    answer: 0
    explain: "Use material you are allowed to share."
task: "Answer aloud in three minutes: how would you build a tool that drafts replies to support emails, and how would you know it is good enough to launch?"
solution: |
  A good answer covers, in order:
  1. Questions: volume, languages, what a wrong reply costs, what data exists.
  2. Smallest version: draft only, a person edits and sends.
  3. Context: the email, the order record, the relevant help pages.
  4. Evals: past emails with good replies; checks for facts and tone.
  5. Risks: private data, instructions hidden in an email, invented promises.
  6. Launch: a few agents first; track how much they edit the drafts.
---

## What you bring

AI features succeed or fail on the screen as much as in the model. You already know how to show progress, handle errors, make streamed text accessible and let a person correct a result. Say so, and show it in your capstone.

## Aim at the right roles

Look for product engineer, full-stack engineer or AI engineer roles that build features on existing models. Research and model training roles ask for a different background. Most AI engineering jobs expect solid ordinary programming, so finish the software engineering beginner and intermediate lessons as well.

## The usual rounds

| Round | What it tests | Prepare by |
|---|---|---|
| Coding | Ordinary programming with APIs and JSON | The same practice as software roles |
| Building | A small model feature, sometimes live | Rebuilding your tool loop from memory |
| Design | Choosing a simple, safe, affordable design | The method in the task below |
| Project review | Whether you measured anything | Your eval table and three failures |

## Questions to practise aloud

- **Retrieval or a long prompt?** If the documents are small and stable, send them and cache them. Otherwise search, and test the search separately.
- **Workflow or agent?** Code for known steps; an agent only when the path cannot be known and the result can be checked.
- **How do you handle made-up answers?** Ground in sources, allow "I do not know", check what can be checked in code and keep a person on risky actions.
- **What is prompt injection?** Instructions hidden in text the model reads. Limit what tools can do, because a prompt cannot block every case.
- **How do you cut cost?** Measure per completed task, then caching, smaller inputs, batch, effort and model, checking evals each time.

## Keep current

Models and prices change often. In an interview, say when you last checked rather than quoting numbers from memory as fact.

## Worked example

A short case study says more than a list of tools. An example of the shape; use your own true numbers:

```text
Problem:  new staff could not find answers in 40 documents
Built:    a question page that names its source
Measured: 30 questions, right document found 26 times
Failed:   answers spread over two documents
Changed:  kept headings with each passage, then measured again
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Numbers you cannot explain | Say how you measured. |
| Hiding what failed | It is the best part to discuss. |
| Naming tools only | Say what the person could now do. |

## Key takeaways

- Lead with a measured project.
- Your interface skill is an advantage here.
- Programming basics are still tested.
