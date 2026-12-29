---
title: "Prioritising"
description: "Choose what to do first, and what not to do."
order: 6
minutes: 14
level: "Intermediate"
quiz:
  - question: "In RICE, what happens to the score when effort rises?"
    options: ["It goes down","It goes up","It stays the same"]
    answer: 0
    explain: "Effort is the divisor."
  - question: "What is a basic need in the Kano model?"
    options: ["Something missed only when absent","A surprise that delights people","A feature nobody has asked for"]
    answer: 0
    explain: "Nobody praises a login that works."
  - question: "What does the W in MoSCoW mean?"
    options: ["Will not do this time","Will do it immediately","Wait for a new designer"]
    answer: 0
    explain: "Saying no is part of the plan."
task: "Score five ideas with RICE, then note where your instinct disagrees and why."
solution: |
  idea         reach impact confidence effort score
  checklist    500   2      0.8        2      400
  dark mode    900   0.5    0.9        3      135
---

There is always more to do than time allows.

## RICE

**Reach x Impact x Confidence / Effort.** Reach is how many people in a period, impact how much it helps each, confidence how sure you are, effort how much work.

The numbers are estimates. Their value is in making assumptions visible.

## Other methods

| Method | Idea |
|---|---|
| Kano | Basic needs, performance features and delighters |
| MoSCoW | Must, should, could, will not |
| Value against effort | A quick two-by-two for workshops |

## Product sense

Frameworks do not decide for you. Ask: does this serve the main user? Does it move the measure we chose? What is the cost of keeping it for years?

## Worked example

The four ideas from the case, scored with RICE. Save as `rice.mjs` and run `node rice.mjs`:

```js
// reach: tenants a month, impact: 0.25 to 3, confidence: 0 to 1, effort: weeks of work
const ideas = [
  { name: 'Checklist of missing documents', reach: 900, impact: 2, confidence: 0.8, effort: 2 },
  { name: 'Photograph documents with a phone', reach: 600, impact: 2, confidence: 0.5, effort: 4 },
  { name: 'Reminder email', reach: 400, impact: 1, confidence: 0.8, effort: 1 },
  { name: 'Dark mode', reach: 1000, impact: 0.25, confidence: 1, effort: 2 },
];

const score = (idea) => (idea.reach * idea.impact * idea.confidence) / idea.effort;

for (const idea of ideas.sort((a, b) => score(b) - score(a))) {
  console.log(String(Math.round(score(idea))).padStart(4), idea.name);
}
```

You should see:

```text
 720 Checklist of missing documents
 320 Reminder email
 150 Photograph documents with a phone
 125 Dark mode
```

The checklist comes first. Low confidence pulls the phone photo idea down, so its next step is research, not building.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Reading a score as a fact | Change one guess and see whether the order holds. |
| Leaving effort to guesswork | Ask the people who will build it. |
| Scoring to defend a choice already made | Agree the numbers before you sort them. |

## Key takeaways

- Score to start a discussion.
- Fix the basics before delighting.
- Say no clearly.
