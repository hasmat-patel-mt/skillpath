---
title: "Linting, formatting and decorators"
description: "Fit TypeScript into a real project."
order: 15
minutes: 13
level: "Intermediate"
quiz:
  - question: "What does a linter find that the type checker may not?"
    options: ["Risky patterns that are valid types","Every spelling error in comments","Slow responses from the server"]
    answer: 0
    explain: "For example a promise nobody awaits."
  - question: "What is a decorator?"
    options: ["A function that adds behaviour to a class or member","A tool that formats the spacing of code","A style sheet used by the editor"]
    answer: 0
    explain: "Frameworks such as Angular use them."
  - question: "Which should run in CI?"
    options: ["Type check, lint and tests","Only the formatter","Only a manual read"]
    answer: 0
    explain: "Automate the checks."
task: "Add scripts for type checking, linting and formatting, and run all three."
solution: |
  "check": "tsc --noEmit && eslint . && prettier --check ."
---

## Tools around the compiler

- **Lint:** ESLint with `typescript-eslint` catches risky code.
- **Format:** Prettier settles layout.
- **Build:** Vite, esbuild and SWC strip types very fast and **do not check them**, so run `tsc` as well.

## Decorators

```ts
function logged<T extends (...args: never[]) => unknown>(method: T, context: ClassMethodDecoratorContext) {
  return function (this: unknown, ...args: Parameters<T>) {
    console.log('calling', String(context.name));
    return method.apply(this, args);
  } as T;
}

class Report {
  @logged
  build() {
    return 'done';
  }
}
```

Decorators need a compile step today. Frameworks such as Angular and NestJS rely on them, and some use an older form switched on in the settings.

## Worked example

A decorator needs a compile step. Save as `decorators.ts`:

```ts
function logged<T extends (...args: never[]) => unknown>(method: T, context: ClassMethodDecoratorContext) {
  return function (this: unknown, ...args: Parameters<T>) {
    console.log('calling', String(context.name));
    return method.apply(this, args);
  } as T;
}

class Report {
  @logged
  summary() {
    return '3 applications';
  }
}

console.log(new Report().summary());
```

Compile and run it with `npx tsc --target es2022 --module nodenext decorators.ts` and `node decorators.js`, in a project with `"type": "module"`:

```text
calling summary
3 applications
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Running decorators with `node file.ts` | Type stripping cannot do it. Compile. |
| Assuming the build tool checks types | Run `tsc` too. |
| Mixing the old and new decorator forms | Follow your framework’s setting. |

## Key takeaways

- Fast build tools skip type checking.
- Lint and format automatically.
- Learn decorators when your framework uses them.
