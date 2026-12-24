---
title: "Testing"
description: "Check behaviour automatically so you can change code safely."
order: 4
minutes: 10
quiz:
  - question: "What should a test mostly check?"
    options: ["What the code does from the outside", "How the code is written on the inside", "That every line has a comment above it"]
    answer: 0
    explain: "Tests tied to internals break on harmless changes."
  - question: "You find a bug. What is a good first step?"
    options: ["Write a test that fails because of it", "Fix it and check once by hand", "Rewrite the module it lives in"]
    answer: 0
    explain: "The failing test proves you reproduced it, and stops it returning."
  - question: "Why is 100% coverage not proof of correctness?"
    options: ["Lines can run without being checked", "Coverage tools only count the files", "Tests cannot run more than one line"]
    answer: 0
    explain: "Coverage shows what ran, not whether the results were right."
task: "Write tests for a function that splits a bill between people and must never lose a penny."
solution: |
  import { test } from 'node:test';
  import assert from 'node:assert/strict';
  import { split } from './split.js';

  test('shares add up to the total', () => {
    const shares = split(1000, 3); // in pennies
    assert.deepEqual(shares, [334, 333, 333]);
  });

  test('rejects zero people', () => {
    assert.throws(() => split(1000, 0));
  });
---

A test runs your code and fails loudly when the answer is wrong.

## A test in Node

```ts
import { test } from 'node:test';
import assert from 'node:assert/strict';

const total = (prices: number[]) => prices.reduce((a, b) => a + b, 0);

test('adds prices', () => {
  assert.equal(total([200, 350]), 550);
});

test('an empty basket is zero', () => {
  assert.equal(total([]), 0);
});
```

Run with `node --test`.

## Kinds of test

| Kind | Checks | Speed |
|---|---|---|
| Unit | One function | Very fast |
| Integration | Pieces together, such as code and database | Slower |
| End to end | A user's path through the app | Slowest |

Have many fast ones and a few that cover the paths that matter most.

## What to test

The normal case, the edges (empty, one, very many), bad input and every bug you have fixed.

## Key takeaways

- Test behaviour, not internals.
- Turn each bug into a test.
- A test you do not trust is worse than none.
