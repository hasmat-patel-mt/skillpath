---
title: "Configuring TypeScript"
description: "Choose settings that protect you."
order: 14
minutes: 13
level: "Intermediate"
quiz:
  - question: "What does strict true do?"
    options: ["Turns on a set of stronger checks","Stops all warnings from showing","Makes the program run faster"]
    answer: 0
    explain: "Start new projects with it."
  - question: "What does noEmit do?"
    options: ["Checks types without writing files","Hides errors from the terminal","Removes comments from code"]
    answer: 0
    explain: "Useful when another tool builds."
  - question: "Is it a good idea to silence errors with any to finish sooner?"
    options: ["No, fix the type or use unknown","Yes, types are optional anyway","Yes, the browser will check later"]
    answer: 0
    explain: "The browser does not check types."
task: "Turn on strict in a project and fix the first five errors without using any."
solution: |
  { "compilerOptions": { "strict": true, "noEmit": true } }
---

`tsconfig.json` tells the compiler what to check and what to produce.

```json
{
  "compilerOptions": {
    "target": "es2022",
    "module": "nodenext",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true,
    "verbatimModuleSyntax": true,
    "erasableSyntaxOnly": true,
    "noEmit": true
  },
  "include": ["src"]
}
```

| Option | Effect |
|---|---|
| `strict` | No implicit `any`, careful null checks and more |
| `noUncheckedIndexedAccess` | A looked up item may be undefined |
| `erasableSyntaxOnly` | Only syntax that Node can strip |
| `noEmit` | Check only |

Framework projects come with their own settings. Read them before changing.

## Older code

Turn on strictness a step at a time, one folder or option after another.

## Worked example

One option, two results. Save as `indexed.ts`:

```ts
const counts: Record<string, number> = { applied: 3 };

const offers = counts['offer'];
console.log(offers.toFixed(0));
```

With only `--strict` it compiles, and then fails when run:

```text
TypeError: Cannot read properties of undefined (reading 'toFixed')
```

With `--noUncheckedIndexedAccess` added, the compiler warns first:

```text
indexed.ts(4,13): error TS18048: 'offers' is possibly 'undefined'.
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| `strict` turned off to get started | Start strict in new projects. |
| `skipLibCheck` hiding your own `.d.ts` errors | Know what it skips. |
| Changing a framework’s settings blindly | Read why each is there. |

## Key takeaways

- Keep `strict` on.
- Match settings to how you run the code.
- Fix errors at the source.
