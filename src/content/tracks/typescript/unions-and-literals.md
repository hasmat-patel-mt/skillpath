---
title: "Unions, intersections and literals"
description: "Say a value is one of several things, or all of them."
order: 5
minutes: 13
level: "Intermediate"
quiz:
  - question: "What does A | B mean?"
    options: ["A value of type A or of type B","A value that is both A and B","The first type that is valid"]
    answer: 0
    explain: "A union is a choice."
  - question: "What does A and B with an ampersand give?"
    options: ["Everything from both","Only shared parts","Neither of them"]
    answer: 0
    explain: "An intersection combines."
  - question: "Why use literal types for a status?"
    options: ["Misspellings are caught","The program runs faster","Strings use less memory"]
    answer: 0
    explain: "Only the listed values are allowed."
task: "Model a payment that is either card, with last four digits, or cash, with no extra data."
solution: |
  type Payment = { kind: 'card'; last4: string } | { kind: 'cash' };
---

```ts
type Size = 'small' | 'medium' | 'large';
type Id = string | number;

interface Timestamps { createdAt: Date }
interface Named { name: string }
type Record1 = Named & Timestamps;

function show(id: Id, size: Size) {
  return `${String(id)} ${size}`;
}

show(7, 'small');
// show(7, 'tiny'); // error
```

## One shape for each case

```ts
type Request =
  | { state: 'loading' }
  | { state: 'done'; data: string[] }
  | { state: 'failed'; message: string };
```

This is a **discriminated union**. You cannot read `data` while loading, because that shape has none. It prevents impossible combinations such as both an error and a result.

## Worked example

You cannot read what may not be there:

```ts
type Load =
  | { state: 'loading' }
  | { state: 'done'; items: string[] }
  | { state: 'failed'; message: string };

function howMany(load: Load) {
  return load.items.length;
}
```

The compiler says:

```text
unions.ts(7,15): error TS2339: Property 'items' does not exist on type 'Load'.
  Property 'items' does not exist on type '{ state: "loading"; }'.
```

Check `load.state === 'done'` first, and `items` becomes available.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| One object with many optional fields | Use one shape for each state. |
| `string` where only three values are valid | Write a union of literals. |
| A shared field with different names | Give every case the same tag name. |

## Key takeaways

- Unions for choices, intersections to combine.
- Literals beat free text.
- Model states so wrong ones cannot exist.
