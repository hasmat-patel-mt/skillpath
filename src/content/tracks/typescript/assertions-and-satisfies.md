---
title: "Assertions, as const and satisfies"
description: "Tell TypeScript what you know, carefully."
order: 8
minutes: 13
level: "Intermediate"
quiz:
  - question: "What does as User do at run time?"
    options: ["Nothing","Validates the data","Converts the object"]
    answer: 0
    explain: "It only changes what the compiler believes."
  - question: "What does satisfies do?"
    options: ["Checks a value and keeps its exact type","Changes a value into the given type","Turns off checking for one line"]
    answer: 0
    explain: "You get both safety and detail."
  - question: "What is the risk of the ! operator?"
    options: ["A null value can still crash","The file becomes much larger","The variable cannot be read"]
    answer: 0
    explain: "It only silences the warning."
task: "Make a config object that must contain only valid colour names but keeps each value's exact type."
solution: |
  const theme = { main: 'blue' } satisfies Record<string, 'blue' | 'red'>;
---

```ts
const input = 'ok' as string;
const roles = ['admin', 'editor'] as const;
type Role = (typeof roles)[number]; // 'admin' | 'editor'

interface Route { path: string; title: string }
const routes = {
  home: { path: '/', title: 'Home' },
  help: { path: '/help', title: 'Help' },
} satisfies Record<string, Route>;

routes.home.path;   // still knows the keys
// routes.shop;     // error: no such key
```

## Assertions are promises

`value as User` does not check anything. If the data is wrong, the program fails later. `as any` removes checking altogether, and `element!` claims something is not null.

```ts
function focusName() {
  const element = document.querySelector('#name');
  if (element instanceof HTMLInputElement) element.focus(); // better than asserting
}
```

## Worked example

`satisfies` checks an object without widening its type:

```ts
type Status = 'applied' | 'interview' | 'offer';

const labels = {
  applied: 'Applied',
  interview: 'Interview',
  ofer: 'Offer',
} satisfies Record<Status, string>;
```

The compiler says:

```text
assertions.ts(6,3): error TS2561: Object literal may only specify known properties, but 'ofer' does not exist in type 'Record<Status, string>'. Did you mean to write 'offer'?
```

With `as Record<Status, string>` instead, you would be overriding the compiler, not asking it to check.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| `as` to make an error go away | Fix the type, or check the value. |
| `!` on something that can be null | Handle the null. |
| `as unknown as X` | Treat it as a warning sign. |

## Key takeaways

- Prefer a check to an assertion.
- `as const` keeps exact values.
- `satisfies` checks without widening.
