---
title: "Basic types"
description: "Name the simple kinds of value."
order: 2
minutes: 12
level: "Beginner"
quiz:
  - question: "Which type is the safest for a value you know nothing about?"
    options: ["unknown","any","never"]
    answer: 0
    explain: "You must check an unknown value before using it."
  - question: "What is a tuple?"
    options: ["An array with fixed positions and types","A function that returns two times","A type that can never exist"]
    answer: 0
    explain: "Each position has its own type."
  - question: "What does the never type describe?"
    options: ["A value that cannot happen","A value that is not yet loaded","An empty piece of text"]
    answer: 0
    explain: "For example a function that always throws."
task: "Type a shopping list, a coordinate pair and a settings value that is not known until it is read."
solution: |
  const items: string[] = ['tea'];
  const point: [x: number, y: number] = [10, 20];
  let saved: unknown;
---

## Primitives

```ts
const title: string = 'Course';
const lessons: number = 12;
const published: boolean = true;
let nickname: string | null = null;
let middle: string | undefined;
```

## Lists and tuples

```ts
const tags: string[] = ['css', 'html'];
const size: [width: number, height: number] = [800, 600];
```

## any, unknown and never

```ts
let loose: any = 'x';
let careful: unknown = 'x';
// careful.toUpperCase();              // error: check it first
if (typeof careful === 'string') careful.toUpperCase();

function fail(message: string): never {
  throw new Error(message);
}
```

`any` switches checking off, and the mistake spreads. Prefer `unknown`. `void` means a function returns nothing useful.

## Enums

A union of strings is often simpler than an `enum`:

```ts
type Status = 'open' | 'done';
const status: Status = 'open';
```

An `enum` also produces JavaScript, so Node cannot run it by only removing types.

## Worked example

`unknown` makes you look before you use a value:

```ts
function shout(raw: unknown): string {
  return raw.toUpperCase();
}

function shoutSafely(raw: unknown): string {
  return typeof raw === 'string' ? raw.toUpperCase() : 'APPLIED';
}
```

The compiler says:

```text
basic.ts(2,10): error TS18046: 'raw' is of type 'unknown'.
```

The second function checks first, so it compiles.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| `String` with a capital S | Write `string`. |
| `any` for data you do not know | Use `unknown` and check it. |
| Typing what is obvious | Let inference do it. |

## Key takeaways

- Use `unknown`, avoid `any`.
- Tuples fix positions.
- A string union is a light enum.
