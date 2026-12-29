---
title: "Cloud design patterns"
description: "Recognise named solutions to common problems."
order: 13
minutes: 16
level: "Advanced"
quiz:
  - question: "What is the Strangler Fig pattern?"
    options: ["Replace an old system piece by piece", "Delete the old system over a weekend", "Run two databases with the same name"]
    answer: 0
    explain: "Traffic moves to new parts gradually."
  - question: "What does a valet key give a client?"
    options: ["Limited direct access to one resource", "Full control of the whole account", "A permanent password for the database"]
    answer: 0
    explain: "A short-lived upload link is a common example."
  - question: "What does CQRS separate?"
    options: ["Reading from writing", "Testing from releasing", "Design from content"]
    answer: 0
    explain: "Each side can then be shaped and scaled for its job."
task: "A user uploads a 500 MB video and it must be processed. Pick patterns from this lesson and draw the flow."
solution: |
  1. Valet key: the browser uploads straight to storage
  2. Claim check: put only the file's address on the queue
  3. Competing consumers: several workers process the queue
  4. Async request-reply: the page polls for "done"
---

A pattern is a name for a solution many teams have needed. Learn what problem each one solves before how it works.

## Changing and shaping systems

| Pattern | Idea |
|---|---|
| Strangler Fig | Move to a new system a part at a time |
| Sidecar | Run a helper beside the application |
| API gateway | One entry point for routing and shared checks |
| Backends for frontends | A backend shaped for each kind of client |
| Anti-corruption layer | Translate between an old model and a new one |

## Messaging and data

| Pattern | Idea |
|---|---|
| Publisher and subscriber | One event, many listeners |
| Competing consumers | Several workers share one queue |
| Claim check | Store the large item, send its reference |
| Materialised view | Keep a ready-made result for fast reads |
| CQRS | Separate models for reading and writing |
| Event sourcing | Store every change, and build state from them |

## Security

**Federated identity** lets another service confirm who someone is. A **gatekeeper** checks requests before they reach the important parts. A **valet key** grants narrow, short access.

## Use with care

CQRS and event sourcing add a lot of work. Use a pattern when you have its problem.

## Worked example

Two messaging patterns side by side. Save as `patterns.mjs`:

```js
// publisher and subscriber: every listener gets every event
const listeners = [];
const publish = (event) => listeners.forEach((listener) => listener(event));
listeners.push((order) => console.log('email got', order));
listeners.push((order) => console.log('stock got', order));
publish('order-1');

// competing consumers: each job goes to one worker only
const jobs = ['photo-1', 'photo-2', 'photo-3', 'photo-4', 'photo-5'];
async function worker(name, ms) {
  let job;
  while ((job = jobs.shift())) {
    await new Promise((resolve) => setTimeout(resolve, ms));
    console.log(name, 'finished', job);
  }
}
await Promise.all([worker('fast worker', 100), worker('slow worker', 250)]);
```

You should see:

```text
email got order-1
stock got order-1
fast worker finished photo-1
fast worker finished photo-3
slow worker finished photo-2
fast worker finished photo-4
slow worker finished photo-5
```

Both listeners got the order. Each photo went to one worker only, and the faster worker did more.

| Problem | Pattern to look at |
|---|---|
| Replace an old system while it runs | Strangler Fig |
| Files too large for a queue message | Claim check |
| A report that is slow to work out each time | Materialised view |
| Phone and web need different data | Backends for frontends |

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Assuming a message arrives once and in order | Make listeners safe to run twice. |
| Using a pattern because it is well known | Name the problem first. |
| CQRS for a simple form | One model is enough until reading and writing really differ. |

## Key takeaways

- Start from the problem.
- Every pattern has a cost.
- Simple code beats a famous pattern you do not need.
