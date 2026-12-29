---
title: "Modules and declaration files"
description: "Share code and describe code you did not write."
order: 13
minutes: 12
level: "Advanced"
quiz:
  - question: "What does import type bring in?"
    options: ["Only types, removed when built","A copy of the whole library","The types and also the values"]
    answer: 0
    explain: "It makes the intent clear."
  - question: "What is a .d.ts file?"
    options: ["Types without implementation","A test that runs on deploy","A compressed JavaScript file"]
    answer: 0
    explain: "It describes existing code."
  - question: "Where do community types for a library often come from?"
    options: ["A package under @types","The browser settings page","A file made by the user"]
    answer: 0
    explain: "Many libraries also include their own."
task: "Write a declaration for an untyped function your page loads from a script tag."
solution: |
  declare function track(event: string, data?: Record<string, unknown>): void;
---

## Modules

A file with `import` or `export` is a module. Its names stay inside unless exported.

```ts
export interface Lesson { title: string }
export const count = (lessons: Lesson[]) => lessons.length;
```

```text
import { count } from './lessons.ts';
import type { Lesson } from './lessons.ts';
```

## Describing other code

```ts
declare const APP_VERSION: string;

declare global {
  interface Window { analytics?: { send(name: string): void } }
}

export {};
```

**Ambient declarations** say that something exists. **Augmentation** adds to types that already exist. Many libraries ship their own types; for others look for `@types/name`.

## Namespaces

`namespace` is an older way to group code. Use ES modules in new code.

## Worked example

With `verbatimModuleSyntax` on, an import used only as a type must say so. `types.ts`:

```ts
export interface Application {
  company: string;
}
```

`modules.ts`:

```ts
import { Application } from './types.ts';

export const first: Application = { company: 'Acme' };
```

The compiler says:

```text
modules.ts(1,10): error TS1484: 'Application' is a type and must be imported using a type-only import when 'verbatimModuleSyntax' is enabled.
```

Write `import type { Application } from './types.ts';`. The project needs `"type": "module"` in `package.json`.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| A file with no import or export | Its names are global. Add `export {}`. |
| Declaring a type for a library that has one | Install or use the real one. |
| Namespaces in new code | Use modules. |

## Key takeaways

- Prefer ES modules.
- `import type` for types only.
- A declaration is a promise, not a check.
