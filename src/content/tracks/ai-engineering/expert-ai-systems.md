---
title: "Expert: designing AI systems you can run"
description: "Architecture, risk and judgement at team scale."
order: 19
minutes: 16
level: "Advanced"
quiz:
  - question: "A new model is released. What lets a team adopt it safely?"
    options: ["An eval set they trust and a staged rollout", "The benchmark scores in the announcement", "A week of one engineer trying it by hand"]
    answer: 0
    explain: "Your own examples and a way back matter more than public scores."
  - question: "Which control holds even if the model is fooled?"
    options: ["Permissions enforced outside the model", "A firm warning in the system prompt", "A second model reading the same input"]
    answer: 0
    explain: "Design as if the model can be talked into anything its tools allow."
  - question: "What shows expert judgement about AI features?"
    options: ["Knowing when to say a model should not be used", "Using an agent wherever one could possibly fit", "Keeping the whole design in your own head"]
    answer: 0
    explain: "Choosing the simple option, and explaining why, is the hard part."
task: "Write a one-page design for an assistant that can refund customers. Cover what it may do alone, what needs a person, what you log, how you evaluate it and how you switch it off."
solution: |
  Alone: look up orders, explain policy.
  Person approves: every refund above 0, at first.
  Limits: per order and per day, enforced by the payments service.
  Logs: inputs, tool calls, approver, outcome.
  Evals: 100 real past requests, including attempts to trick it.
  Off switch: feature flag back to the normal support form.
---

At this level the question is no longer how to call a model. It is what the whole system should do, and what happens when parts of it are wrong.

## Design for failure

- What is the worst action this system can take, and what stops it?
- Which steps need a person, and when can that be relaxed?
- What does the user get when the model is unavailable?

## Make change routine

Version prompts, run evals automatically on every change, release to a small share first and keep a way back. Then a new model is an ordinary upgrade rather than a gamble.

## Lead others

Write down decisions and the options you rejected. Teach the team to read transcripts and failures. Say early when a plan will not work.

## How you know you are there

People bring you unclear problems, and you can say what to build, what not to build and how you will know.

## Worked example

Give a new version to 10 in 100 people, and decide what happens when the model is down. Save as `rollout.ts`:

```ts
import { createHash } from 'node:crypto';

// the same person always lands in the same group
const inGroup = (userId: string, percent: number) =>
  createHash('sha256').update(userId).digest().readUInt32BE(0) % 100 < percent;

type Model = (question: string) => Promise<string>;

async function answer(userId: string, question: string, models: { current: Model; next: Model }) {
  const model = inGroup(userId, 10) ? models.next : models.current;
  try {
    return await model(question);
  } catch {
    return 'The assistant is not available. Search the help pages instead.';
  }
}

const users = Array.from({ length: 1000 }, (_, i) => `user-${i}`);
console.log(users.filter((u) => inGroup(u, 10)).length, 'of 1000 get the new version');

const down: Model = async () => {
  throw new Error('service down');
};
console.log(await answer('user-1', 'Where is my order?', { current: down, next: down }));
```

It prints:

```text
100 of 1000 get the new version
The assistant is not available. Search the help pages instead.
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Switching everyone at once | Start with a small share. |
| A random group on each request | Keep each person in one group. |
| No answer when the service is down | Plan the reduced page. |

## Key takeaways

- Limit actions in code, not in hope.
- Evals make upgrades safe.
- Expertise shows in judgement and in helping others.
