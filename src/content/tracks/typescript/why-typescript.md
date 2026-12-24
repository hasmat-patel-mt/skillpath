---
title: "Why TypeScript, and first steps"
description: "Catch mistakes before the code runs."
order: 1
minutes: 10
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

## Key takeaways

- Types help before the program runs.
- They disappear at run time.
- Adopt it gradually.
