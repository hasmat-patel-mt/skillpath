---
title: "Code other people can change"
description: "Clear names, small pieces and no surprises."
order: 3
minutes: 12
quiz:
  - question: "When is a comment most useful?"
    options: ["To explain why the code does this", "To repeat what each line is doing", "To keep old code in case you need it"]
    answer: 0
    explain: "The code shows what. It often cannot show why."
  - question: "Two blocks look alike but follow different business rules. What should you do?"
    options: ["Leave them separate for now", "Merge them behind several flags", "Delete one and reuse the other"]
    answer: 0
    explain: "Code that only looks alike will change for different reasons."
  - question: "Why prefer a function that returns a value over one that changes shared data?"
    options: ["It is easier to understand and test", "It always uses much less memory", "It can only be called one time"]
    answer: 0
    explain: "Its effect is visible where it is called."
task: "Rewrite this so a new colleague can follow it: const f = (a: any[]) => a.filter(x => x.s == 1 && x.t > 0).reduce((p, x) => p + x.t, 0)"
solution: |
  interface Order { status: 'paid' | 'open'; total: number }

  function paidRevenue(orders: Order[]): number {
    return orders
      .filter((order) => order.status === 'paid')
      .reduce((sum, order) => sum + order.total, 0);
  }
---

You will read far more code than you write, including your own after you have forgotten it.

## Before

```ts
function proc(d: any) {
  if (d) {
    if (d.u) {
      if (d.u.a) return d.u.a > 17;
    }
  }
  return false;
}
```

## After

```ts
function isAdult(account?: { user?: { age?: number } }): boolean {
  const age = account?.user?.age;
  return age !== undefined && age >= 18;
}
```

The name says what it answers, the types say what it needs and the nesting is gone.

## Habits

- Name things after what they mean, not how they are stored.
- Return early instead of nesting.
- One function, one job.
- Match the style around you. Let a formatter settle spacing.
- Delete dead code; Git remembers it.

## Don't build for imagined futures

Extra layers for needs that may never come make every real change harder. Add them when the need appears.

## Worked example

A rewrite is only safe if you can show it behaves the same. `age.ts`:

```ts
export function isAdult(account?: { user?: { age?: number } }): boolean {
  const age = account?.user?.age;
  return age !== undefined && age >= 18;
}
```

`age.test.mjs`, then `node --test`:

```js
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { isAdult } from './age.ts';

for (const [name, account, expected] of [
  ['18 counts', { user: { age: 18 } }, true],
  ['17 does not', { user: { age: 17 } }, false],
  ['no age', { user: {} }, false],
  ['no user', {}, false],
  ['nothing at all', undefined, false],
]) {
  test(name, () => assert.equal(isAdult(account), expected));
}
```

Five tests pass, including the edge at exactly 18.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Rewriting with no tests | Write them first. |
| Clever one-liners | Write what a tired reader can follow. |
| A rename and a behaviour change together | Make two commits. |

## Key takeaways

- Optimise for the reader.
- Comments explain why.
- Solve today's problem cleanly.
