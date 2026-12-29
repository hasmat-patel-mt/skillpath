---
title: "keyof, mapped and conditional types"
description: "Compute types from other types."
order: 12
minutes: 13
level: "Advanced"
quiz:
  - question: "What does keyof User produce?"
    options: ["A union of its property names","A list of all its values","The number of its properties"]
    answer: 0
    explain: "It works on the type."
  - question: "What does a mapped type do?"
    options: ["Builds a type from each key of another","Draws a chart of your type names","Copies an object while it is running"]
    answer: 0
    explain: "Partial is written this way."
  - question: "What should you do when a type becomes unreadable?"
    options: ["Simplify it or split it up","Add more conditions to it","Cast everything to any"]
    answer: 0
    explain: "Types are read by people too."
task: "Make a type that turns every property name into an onChange handler name."
solution: |
  type Handlers<T> = { [K in keyof T & string as `on${Capitalize<K>}Change`]: (value: T[K]) => void };
---

```ts
interface Settings { theme: string; size: number }

type Key = keyof Settings; // 'theme' | 'size'

type Flags<T> = { [K in keyof T]: boolean };
const changed: Flags<Settings> = { theme: true, size: false };

type ElementOf<T> = T extends (infer U)[] ? U : T;
type A = ElementOf<string[]>; // string

type Route = `/users/${number}`;
const ok: Route = '/users/7';
// const bad: Route = '/users/me'; // error

type Json = string | number | boolean | null | Json[] | { [key: string]: Json };
const data: Json = { list: [1, { done: true }] };
```

These are **mapped**, **conditional**, **template literal** and **recursive** types. Library authors use them a lot. In application code, use them when they remove real repetition.

## Worked example

A template literal type for an address:

```ts
type ApplicationPath = `/applications/${number}`;

const good: ApplicationPath = '/applications/7';
const bad: ApplicationPath = '/applications/new';
```

The compiler says:

```text
advanced.ts(4,7): error TS2322: Type '"/applications/new"' is not assignable to type '`/applications/${number}`'.
```

`7` fits `${number}`; `new` does not.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Clever types nobody can read | Prefer a simple one. |
| Recursive types with no end | Give them a base case. |
| A conditional type where a union works | Start simple. |

## Key takeaways

- `keyof` lists keys.
- Mapped types transform them.
- Clever is not the same as clear.
