---
title: "Generics"
description: "Write code that works with many types and stays safe."
order: 10
minutes: 13
level: "Intermediate"
quiz:
  - question: "What is a generic type parameter?"
    options: ["A placeholder filled in when used","A value that is shared by all files","A type that means anything goes"]
    answer: 0
    explain: "The caller's type is carried through."
  - question: "What does extends do in a generic?"
    options: ["Limits which types are accepted","Makes a new class from another","Adds a method to the value"]
    answer: 0
    explain: "It is a constraint."
  - question: "Why is it better than any?"
    options: ["The relation between types is kept","The code is always shorter","It runs without a compile step"]
    answer: 0
    explain: "You get the right type back."
task: "Write a groupBy function that works for any list and returns the groups by a key."
solution: |
  function groupBy<T>(items: T[], key: (item: T) => string): Record<string, T[]>
---

```ts
function first<T>(items: T[]): T | undefined {
  return items[0];
}

const n = first([1, 2, 3]);      // number | undefined
const s = first(['a']);          // string | undefined

interface ApiResult<T> {
  data: T;
  error?: string;
}

const result: ApiResult<string[]> = { data: ['ok'] };

function longest<T extends { length: number }>(a: T, b: T) {
  return a.length >= b.length ? a : b;
}

longest('abc', 'ab');
longest([1], [1, 2]);
// longest(1, 2); // error: numbers have no length

function pluck<T, K extends keyof T>(items: T[], key: K): T[K][] {
  return items.map((item) => item[key]);
}

pluck([{ id: 1, name: 'Asha' }], 'name'); // string[]
```

## When to use one

When the output type depends on the input type. If a parameter appears only once, you probably do not need it.

## Key takeaways

- Generics carry types through.
- Constrain what you use.
- Start concrete, generalise later.
