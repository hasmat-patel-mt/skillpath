---
title: "Capstone: an assistant that answers from documents"
description: "A complete AI feature with sources, evals, limits and a measured cost."
order: 16
minutes: 25
level: "Intermediate"
quiz:
  - question: "What should the assistant do when the documents do not cover a question?"
    options: ["Say so, and suggest where to ask", "Answer from general knowledge quietly", "Return the closest passage as the answer"]
    answer: 0
    explain: "A confident answer with no source is the failure that loses trust."
  - question: "Which evidence says most in an interview?"
    options: ["Eval scores before and after your changes", "A short video of one question going well", "The length and detail of the system prompt"]
    answer: 0
    explain: "Anyone can make one good example. Measured change shows engineering."
  - question: "Where is a daily spending limit enforced?"
    options: ["In your server code", "In the system prompt", "In the page script"]
    answer: 0
    explain: "A limit the model or the visitor can talk past is not a limit."
task: "Build the assistant, write 30 eval cases, and record the score and the cost per question for your first version and your best one."
solution: |
  A results table for the README (use your own numbers):
    Version   Passed    Cost per question   Slowest 5%
    first     __/30     $____               __ s
    best      __/30     $____               __ s
    Change that helped most: ______
    Still fails on: ______
---

Choose a set of documents you are **allowed to use**: your own notes, open documentation or a public handbook. Build a page where someone asks a question and gets an answer with its source. Never use an employer's or client's documents without permission.

## Must have

- Retrieval that returns the source of each passage.
- A clear "the documents do not say" answer.
- A streamed reply on a page that works with a keyboard and screen reader.
- The key on the server, and input length limited.
- A check of `stop_reason` and a message for each failure.
- One tool that changes something, with a confirmation step.
- Logs of tokens, time and errors for every request.
- A daily spending cap.

## The eval set

Thirty cases, in a file, run with one command:

| Kind | Cases |
|---|---|
| Ordinary questions | 15 |
| Answer spread over two documents | 5 |
| Not in the documents | 5 |
| Vague or misspelled | 3 |
| Trying to override the instructions | 2 |

For each, record which document should be found. Then you can tell a search failure from an answering failure.

## Score yourself

| Question | Ready when |
|---|---|
| How often is it right? | You give a number and how you measured it |
| What does one question cost? | You know, from your logs |
| What can a malicious document make it do? | Nothing without a person's approval |
| What did you try that did not help? | You have an example |

## Key takeaways

- Evals are the centre of the project, not an extra.
- Limits live in code.
- Publish what still fails; it shows judgement.
