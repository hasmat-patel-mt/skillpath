---
title: "Getting structured data"
description: "Turn free text into objects your code can trust."
order: 6
minutes: 13
level: "Intermediate"
quiz:
  - question: "Why use a schema?"
    options: ["So the reply has the fields your code expects","To make replies longer","To store the key"]
    answer: 0
    explain: "Free text is hard to use in code."
  - question: "Does a valid shape mean correct facts?"
    options: ["No","Yes","Only for numbers"]
    answer: 0
    explain: "Check important values yourself."
  - question: "What if the reply was cut off?"
    options: ["Do not use it","Guess the rest","Save it anyway"]
    answer: 0
    explain: "Check stop_reason."
task: "Extract name, email and requested service from a contact message."
solution: |
  const Lead = z.object({ name: z.string(), email: z.string(), service: z.string() });
---

```ts
import Anthropic from '@anthropic-ai/sdk';
import { z } from 'zod';
import { zodOutputFormat } from '@anthropic-ai/sdk/helpers/zod';

const client = new Anthropic();
const Task = z.object({ title: z.string(), urgent: z.boolean() });

const response = await client.messages.parse({
  model: 'claude-opus-5-6',
  max_tokens: 16000,
  messages: [{ role: 'user', content: 'The checkout button is broken, please fix today!' }],
  output_config: { format: zodOutputFormat(Task) },
});

if (response.stop_reason !== 'end_turn') throw new Error('No usable output');
console.log(response.parsed_output);
```

## Worked example

See what a schema says, and what failing it looks like. Save as `task.ts`:

```ts
import { z } from 'zod';

const Task = z.object({ title: z.string(), urgent: z.boolean() });

// roughly what the model is told about the shape
console.log(JSON.stringify(z.toJSONSchema(Task).properties));

const result = Task.safeParse({ title: 'Fix checkout', urgent: 'yes' });
if (!result.success) console.log(z.prettifyError(result.error));
```

It prints:

```text
{"title":{"type":"string"},"urgent":{"type":"boolean"}}
✖ Invalid input: expected boolean, received string
  → at urgent
```

`"yes"` is a string, not a boolean.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| `as Task` to silence TypeScript | Validate at run time. |
| Vague field names such as `flag` | Name what it means. |
| No handling of a failed reply | Catch it and tell the person. |

## Key takeaways

- One schema, checked for you.
- Shape is not truth.
- Ask a person before acting on anything risky.
