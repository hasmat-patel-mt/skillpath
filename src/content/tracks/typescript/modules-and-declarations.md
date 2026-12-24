---
title: "Modules and declaration files"
description: "Share code and describe code you did not write."
order: 13
minutes: 11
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

## Key takeaways

- Prefer ES modules.
- `import type` for types only.
- A declaration is a promise, not a check.
