---
title: "Coding and system design interviews"
description: "Prepare for the rounds that often come before anything else."
order: 14
minutes: 19
level: "Intermediate"
quiz:
  - question: "What should you do before writing code in an interview?"
    options: ["Restate the problem and ask about edge cases", "Start typing at once to show your speed", "Ask the interviewer to suggest a solution"]
    answer: 0
    explain: "Clear questions show how you would work with a customer too."
  - question: "Which structure helps you find a value quickly by key?"
    options: ["A map", "A stack", "A queue"]
    answer: 0
    explain: "A map looks up by key without scanning every item."
  - question: "Where does a system design answer start?"
    options: ["With the users, the needs and the limits", "With the newest database you have heard of", "With a diagram of many separate services"]
    answer: 0
    explain: "The design follows from what it has to do and how much of it."
task: "Solve this aloud in 20 minutes: given a list of order numbers, return the first one that appears twice. State how time and memory grow."
solution: |
  function firstRepeat(ids: string[]): string | null {
    const seen = new Set<string>();
    for (const id of ids) {
      if (seen.has(id)) return id;
      seen.add(id);
    }
    return null;
  }
  // One pass: time and memory grow in line with the number of orders.
---

Many companies test coding before they look at anything else. Practise a little every day for several weeks rather than a lot at the end.

## What to practise

Arrays and strings, maps and sets, stacks and queues, trees and graphs, sorting and searching. Learn to say how time and memory grow as the input grows.

## A way through any problem

1. Restate it and give an example.
2. Ask about empty input, repeats and size.
3. Describe a simple solution first.
4. Improve it if it is too slow.
5. Write it, then walk through your example.

```ts
// Find two prices that add up to a target, in one pass.
function pairFor(prices: number[], target: number): [number, number] | null {
  const seen = new Map<number, number>(); // price -> position
  for (let i = 0; i < prices.length; i++) {
    const other = seen.get(target - prices[i]);
    if (other !== undefined) return [other, i];
    seen.set(prices[i], i);
  }
  return null;
}
```

## System design

You may be asked to design something like a document search for a customer.

| Step | Ask or decide |
|---|---|
| Needs | Who uses it, and what must it do? |
| Numbers | How many users, documents and requests? |
| Parts | Data in, storage, service, screen |
| Failure | What breaks, and what happens then? |
| Safety | Who may see what? |
| Trade-offs | What did you choose not to do? |

As an FDE, add the customer's limits: their cloud, their security rules and who will run it later. The [system design lesson](/courses/software-engineering/system-design/) goes further.

## Worked example

Test the edge cases you would say aloud. Add `export` in front of `function pairFor`, save it as `pair.ts`, and add `pair.test.ts`:

```ts
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { pairFor } from './pair.ts';

test('finds the two positions', () => assert.deepEqual(pairFor([5, 20, 15], 35), [1, 2]));
test('one price cannot be used twice', () => assert.equal(pairFor([10], 20), null));
test('two equal prices', () => assert.deepEqual(pairFor([10, 10], 20), [0, 1]));
test('an empty list', () => assert.equal(pairFor([], 5), null));
```

`node --test` passes all four.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Coding before asking about the input | Ask first. |
| Silence while you think | Say what you are trying. |
| Stopping when it compiles | Walk through an example. |

## Key takeaways

- Think aloud: your reasoning is being judged.
- Start simple, then improve.
- Design for the stated need and name the trade-offs.
