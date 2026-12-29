---
title: "Why TypeScript, and first steps"
description: "Catch mistakes before the code runs."
order: 1
minutes: 9
level: "Beginner"
quiz:
  - question: "When does TypeScript report a type error?"
    options: ["While you write or build","After users see the page","Only when the server restarts"]
    answer: 0
    explain: "Types are checked before the code runs."
  - question: "What happens to types in the running program?"
    options: ["They are removed","They are enforced","They are stored"]
    answer: 0
    explain: "The browser runs plain JavaScript."
  - question: "Is valid JavaScript also usable in a TypeScript project?"
    options: ["Yes, you can adopt it bit by bit","No, every line must be rewritten","Only if it uses no functions"]
    answer: 0
    explain: "TypeScript builds on JavaScript."
task: "Install TypeScript, write a function with typed parameters, pass the wrong type and read the error."
solution: |
  npm install --save-dev typescript
  npx tsc --init
  npx tsc --noEmit
---

**TypeScript** is JavaScript with types. A type says what kind of value something holds, so your editor can warn you early and suggest the right properties.

## A first example

```ts
function greet(name: string, times: number) {
  return `Hello ${name}! `.repeat(times);
}

greet('Asha', 2);
// greet('Asha', 'two');  // error: a string is not a number
```

## Run it

| Way | Use |
|---|---|
| [TypeScript Playground](https://www.typescriptlang.org/play) | Try ideas in the browser |
| `tsc` | Check types and produce JavaScript |
| `node file.ts` | Recent Node strips the types and runs the file |

Running a file with Node does **not** check types. Run `tsc --noEmit` for that. Tools such as `tsx` and the older `ts-node` also run TypeScript.

## Worked example

A bug that JavaScript accepts: the discount arrives from a form as text. Save as `why.ts` and run `npx tsc --noEmit --strict why.ts`:

```ts
function total(prices: number[], discount: number) {
  return prices.reduce((sum, price) => sum + price, 0) - discount;
}

const fromForm = '50'; // an input always gives text
total([200, 100], fromForm);
```

The compiler says:

```text
why.ts(6,19): error TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.
```

The fix is `total([200, 100], Number(fromForm))`. In plain JavaScript the answer would quietly be 250.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Expecting types to check data while running | They are removed. Validate outside data. |
| Adding `any` to silence an error | Read what it is telling you. |
| Running with `node file.ts` as the only check | Also run `tsc --noEmit`. |

## Key takeaways

- Types help before the program runs.
- They disappear at run time.
- Adopt it gradually.
