---
title: "Narrowing and type guards"
description: "Check what you have, and TypeScript follows."
order: 6
minutes: 14
level: "Intermediate"
quiz:
  - question: "What does narrowing do?"
    options: ["Reduces a union after a check","Deletes unused code","Shortens long type names"]
    answer: 0
    explain: "Inside the branch the type is more exact."
  - question: "What is a type predicate?"
    options: ["A function that tells TypeScript the type","A type that predicts the next value","A check done by the database server"]
    answer: 0
    explain: "Its return type reads value is Something."
  - question: "Why assign to never in a default branch?"
    options: ["A new case becomes a compile error","The program stops more quietly","It saves memory at run time"]
    answer: 0
    explain: "It proves every case is handled."
task: "Add a paid state to a request union and see the compiler point to the switch you forgot."
solution: |
  const exhausted: never = value;
---

```ts
type Shape =
  | { kind: 'circle'; radius: number }
  | { kind: 'square'; side: number };

function area(shape: Shape): number {
  switch (shape.kind) {
    case 'circle': return Math.PI * shape.radius ** 2;
    case 'square': return shape.side ** 2;
    default: {
      const never: never = shape;
      return never;
    }
  }
}

function describe(value: string | number | Date | null) {
  if (value === null) return 'nothing';
  if (typeof value === 'string') return value.trim();
  if (value instanceof Date) return value.toISOString();
  return value.toFixed(2);
}

interface User { name: string }
function isUser(value: unknown): value is User {
  return typeof value === 'object' && value !== null && 'name' in value && typeof value.name === 'string';
}
```

Checks with `typeof`, `instanceof`, `===`, `in` and truthiness all narrow. Take care with truthiness: `0` and `''` are false too.

A predicate is only as honest as its check. TypeScript believes you.

## Worked example

The `never` check finds every place that forgot a new case. `offer` was added to the type, and the function was not updated:

```ts
type Status =
  | { kind: 'applied' }
  | { kind: 'interview'; date: string }
  | { kind: 'offer'; salary: number }; // added later

function label(status: Status): string {
  switch (status.kind) {
    case 'applied':
      return 'Applied';
    case 'interview':
      return `Interview on ${status.date}`;
    default: {
      const missed: never = status;
      return missed;
    }
  }
}
```

The compiler says:

```text
narrowing.ts(13,13): error TS2322: Type '{ kind: "offer"; salary: number; }' is not assignable to type 'never'.
```

Add `case 'offer':` and the error goes.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| `if (value)` when `0` is valid | Compare with `null` or `undefined`. |
| A type guard that checks too little | The compiler trusts it, so check properly. |
| No `default` in a switch over a union | Add the `never` check. |

## Key takeaways

- Check, then use.
- Handle every case.
- Keep guards truthful.
