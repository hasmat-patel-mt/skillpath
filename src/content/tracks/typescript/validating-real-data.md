---
title: "Types for data from outside"
description: "Check data at the edge, where types cannot."
order: 16
minutes: 14
level: "Advanced"
quiz:
  - question: "Does a TypeScript type check an API reply?"
    options: ["No, you must check it","Yes, automatically","Only in strict mode"]
    answer: 0
    explain: "Types are gone when the program runs."
  - question: "What does z.infer give you?"
    options: ["A type from the schema","A schema from a type","A test from the file"]
    answer: 0
    explain: "One definition serves both."
  - question: "Where should validation happen?"
    options: ["Where data enters your program","In every function that uses it","Only in the style sheet"]
    answer: 0
    explain: "After that, trust the type."
task: "Validate a saved settings value from localStorage and fall back to defaults when it is wrong."
solution: |
  const result = Settings.safeParse(JSON.parse(raw));
  const settings = result.success ? result.data : defaults;
---

Forms, APIs, files and storage can contain anything.

## With a schema

```ts
import { z } from 'zod';

const User = z.object({
  id: z.number(),
  name: z.string().min(1),
});

type User = z.infer<typeof User>;

export function readUser(text: string): User | null {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return null;
  }
  const result = User.safeParse(raw);
  return result.success ? result.data : null;
}
```

```bash
npm install zod
```

## The boundary

Treat incoming data as `unknown`, check it once, and let the rest of the code rely on the type.

## Worked example

Check outside data once, with Zod. Run `npm install zod`, save as `validate.ts` and run `node validate.ts`:

```ts
import { z } from 'zod';

const Application = z.object({
  company: z.string().min(1),
  status: z.enum(['applied', 'interview', 'offer']),
});

for (const text of ['{"company":"Acme","status":"applied"}', '{"company":"","status":"hired"}']) {
  const result = Application.safeParse(JSON.parse(text));
  if (result.success) console.log('ok:', result.data.company);
  else for (const issue of result.error.issues) console.log(`${issue.path.join('.')}: ${issue.message}`);
}
```

```text
ok: Acme
company: Too small: expected string to have >=1 characters
status: Invalid option: expected one of "applied"|"interview"|"offer"
```

The second input passes `JSON.parse` but not the schema, and each problem is named.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| `JSON.parse(text) as User` | That checks nothing. |
| A type and a schema written separately | Derive the type with `z.infer`. |
| Validating the same data again and again | Check where it enters. |

## Key takeaways

- Types do not guard run time.
- Validate at the edge.
- Derive the type from the schema.
