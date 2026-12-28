---
title: "The JavaScript and TypeScript you need"
description: "Async code, errors, environment variables and types."
order: 2
minutes: 10
quiz:
  - question: "Why do model calls use await?"
    options: ["The reply arrives later","It makes the model smarter","It hides the key"]
    answer: 0
    explain: "A network request takes time."
  - question: "Where do you keep an API key?"
    options: ["In an environment variable on the server","In the client bundle","In a public repository"]
    answer: 0
    explain: "Keep .env out of Git."
  - question: "What does a type not do?"
    options: ["Check data that arrives at run time","Help your editor","Describe an object's shape"]
    answer: 0
    explain: "Validate outside data with a schema such as Zod."
task: "Write an async function that fetches a JSON file and returns a clear message if it fails."
solution: |
  async function load(url: string) {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (error) {
      return { error: 'Could not load. Try again.' };
    }
  }
---

## Four things to be comfortable with

1. `async` and `await`
2. `try` and `catch`
3. Environment variables
4. Types, and **Zod** to check data at run time

```ts
import { z } from 'zod';

const Ticket = z.object({ title: z.string(), priority: z.enum(['low', 'high']) });
type Ticket = z.infer<typeof Ticket>;
```

Use Node.js to run your code. Add `.env` to `.gitignore`.

## Key takeaways

- Every model call can fail: plan for it.
- Secrets stay on the server.
- One Zod schema gives you the check and the type.
