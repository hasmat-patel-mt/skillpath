---
title: "Advanced: long tasks, context and cost"
description: "Keep quality up and bills down as usage grows."
order: 18
minutes: 15
level: "Advanced"
quiz:
  - question: "A long agent run gets worse as the history grows. What is a sound response?"
    options: ["Keep what matters and summarise or drop the rest", "Repeat every instruction on each new turn", "Raise max_tokens until the problem goes away"]
    answer: 0
    explain: "Context is a budget. Old tool output often crowds out what still matters."
  - question: "Which job suits batch processing?"
    options: ["Tagging last month's tickets overnight", "Answering a customer who is waiting", "Completing code as someone types"]
    answer: 0
    explain: "Batches are cheaper but not immediate."
  - question: "When is routing easy requests to a small model worth it?"
    options: ["When evals show quality holds on those requests", "Whenever the small model has a lower list price", "When the prompt is longer than the reply"]
    answer: 0
    explain: "A router adds moving parts. Prove the saving and the quality first."
task: "Take an AI feature you built. Estimate its cost per completed task, then name the two changes most likely to reduce it and how you would check quality for each."
solution: |
  Now: 6 calls per task, about $0.04 each, so $0.24 per task.
  1. Cache the fixed instructions: check cache_read_input_tokens
     and confirm the eval score is unchanged.
  2. Trim tool results to the fields used: rerun the eval and
     compare turns and cost per task.
---

A demo sends one short request. A real system runs for many turns, thousands of times a day.

## Context is a budget

- Return only the fields a tool call needs.
- Keep notes or a summary for long tasks instead of the whole history.
- Give separate sub-tasks their own context, and pass back only the result.
- Keep the start of the prompt fixed, so caching can work.

## Cost levers, in a sensible order

| Lever | Trade-off |
|---|---|
| Prompt caching | None for quality, needs a stable prefix |
| Smaller inputs | Needs care not to drop facts |
| Batch processing (half price) | Results arrive later |
| Lower effort | Check with evals |
| Smaller model for easy work | A second thing to test and run |

Judge **cost per completed task**. A cheaper call that needs three retries is not cheaper.

## Worked example

A tool result stays in the conversation, so you pay for it on every later turn. Trim it before you add it. Save as `slim.ts`:

```ts
// what the database returns
const order = {
  id: 'A-1042',
  status: 'shipped',
  eta: '2027-01-03',
  address: '14 Lake Road, Pune',
  history: Array.from({ length: 20 }, (_, i) => ({ step: i + 1, note: 'scanned at depot' })),
  staffNotes: 'Customer called twice.',
};

// what the model needs to answer "where is my order?"
const forModel = ({ id, status, eta }: typeof order) => ({ id, status, eta });

console.log(JSON.stringify(order).length, 'characters before');
console.log(JSON.stringify(forModel(order)).length, 'characters after');
console.log(JSON.stringify(forModel(order)));
```

It prints:

```text
885 characters before
53 characters after
{"id":"A-1042","status":"shipped","eta":"2027-01-03"}
```

The staff notes and address never reach the model either.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Returning the whole database row | Pick the fields. |
| Rewriting earlier turns to save tokens | Trim before adding. Changing history breaks caching, and the API may reject it. |
| Something that changes every time at the start | Put fixed text first. |

## Key takeaways

- Decide what the model needs to see.
- Take the free savings before the risky ones.
- Every change goes through the evals.
