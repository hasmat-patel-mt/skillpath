---
title: "Writing prompts that work"
description: "Give the model what a capable new colleague would need."
order: 3
minutes: 9
quiz:
  - question: "Why explain the reason behind a rule?"
    options: ["The model can then handle cases you missed", "Reasons make the request cheaper to run", "Rules without reasons are rejected"]
    answer: 0
    explain: "A reason lets the model generalise. A bare rule only covers what it says."
  - question: "Why wrap a pasted document in tags?"
    options: ["It separates material from instructions", "It compresses the document into fewer tokens", "It stops the model from quoting the text"]
    answer: 0
    explain: "Clear boundaries help the model tell what to act on from what to read."
  - question: "How should you decide whether a new prompt is better?"
    options: ["Run both over the same set of examples", "Try one example and read the reply", "Ask the model which prompt it prefers"]
    answer: 0
    explain: "One example can improve while ten others get worse."
task: "Rewrite this prompt so a new colleague could follow it: Summarise the ticket. Be good and concise."
solution: |
  You are helping a support lead decide what to handle first.
  Summarise the ticket inside the <ticket> tags in at most three lines:
  1. What the customer is trying to do.
  2. What goes wrong, with any error text quoted exactly.
  3. How urgent it looks, and why.
  If the ticket does not say something, write "not stated". The lead will
  act on this without opening the ticket, so never guess.

  <ticket>{{ticket}}</ticket>
---

A prompt is a briefing. The model is capable but knows nothing about your product, your users or what you did yesterday.

## Say what it needs to know

1. **The goal** and who the output is for.
2. **The material**, clearly separated from your instructions.
3. **The shape** of a good answer: length, format, tone.
4. **What to do when unsure**, such as saying the information is missing.

```ts
const system = `You write release notes for people who use our app, not developers.
Describe what changed for them, because internal names mean nothing to them.
If a change has no visible effect, leave it out.`;

const content = `<changes>
${commitMessages}
</changes>

Write the release notes as a short bulleted list.`;
```

## Habits that help

- Explain why, not only what.
- Show an example when the format is easier to show than describe. Vary the examples, or the model copies them closely.
- Put long documents first and the question after them.
- Prefer plain sentences over shouting in capitals. Emphasis on everything emphasises nothing.

## Improve with evidence

Change one thing, rerun the same examples and compare. Read the failures: they usually show missing information more than missing commands. Lesson 9 turns this into an eval.

## Key takeaways

- Brief the model as you would a new colleague.
- Separate material from instructions.
- Judge changes on a set of examples.
