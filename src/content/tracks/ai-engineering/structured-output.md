---
title: "Getting data back, not prose"
description: "Ask for a shape your code can rely on."
order: 5
minutes: 11
level: "Intermediate"
quiz:
  - question: "Why use a schema instead of asking for JSON in the prompt?"
    options: ["The API holds the reply to the shape", "Schemas make the facts in it correct", "Prompts cannot mention JSON at all"]
    answer: 0
    explain: "The schema controls shape. It does not make the values true."
  - question: "A reply matches the schema. What can still be wrong?"
    options: ["The values themselves", "The names of the fields", "The type of each field"]
    answer: 0
    explain: "Validate important values in code: a date can be well formed and still wrong."
  - question: "Why add an option such as unknown to an enum?"
    options: ["So the model is not forced to guess", "So the request costs fewer tokens", "So parsing errors are never raised"]
    answer: 0
    explain: "Without a way to say it does not know, the model has to pick something."
task: "Write a schema for pulling a meeting request out of an email: who, proposed date (may be missing), length in minutes and whether it is urgent."
solution: |
  const Meeting = z.object({
    from: z.string(),
    proposedDate: z.string().nullable().describe('YYYY-MM-DD, or null if none is given'),
    minutes: z.number().nullable(),
    urgent: z.boolean(),
  });
---

Prose is fine for people. Code needs fields. Structured outputs constrain the reply to a schema you define.

## Parse into a typed object

```ts
import Anthropic from '@anthropic-ai/sdk';
import { zodOutputFormat } from '@anthropic-ai/sdk/helpers/zod';
import { z } from 'zod';

const Ticket = z.object({
  category: z.enum(['billing', 'bug', 'question', 'unknown']),
  summary: z.string(),
  needsReplyToday: z.boolean(),
});

const client = new Anthropic();

const response = await client.messages.parse({
  model: 'claude-opus-5-6',
  max_tokens: 16000,
  messages: [{ role: 'user', content: `Triage this ticket:\n${ticketText}` }],
  output_config: { format: zodOutputFormat(Ticket) },
});

if (response.stop_reason !== 'end_turn') throw new Error(`No usable output: ${response.stop_reason}`);
console.log(response.parsed_output!.category);
```

`parse()` can also throw if the reply was cut off, so wrap it in `try` where a failure matters.

## Design the schema for the model

- Name fields the way you would explain them.
- Use `.describe()` for formats and units.
- Allow `null` or `unknown` when the answer may not be there.

## Worked example

Check a reply against the same kind of schema, and handle the ones that fail. It needs `npm install zod`. Save as `ticket.ts`:

```ts
import { z } from 'zod';

const Ticket = z.object({
  category: z.enum(['billing', 'bug', 'question', 'unknown']),
  summary: z.string().min(1),
  orderId: z.string().nullable(),
});

const replies = [
  '{"category":"billing","summary":"Charged twice","orderId":"A-1042"}',
  '{"category":"complaint","summary":"Charged twice","orderId":null}',
  'Sure! Here is the ticket:',
];

for (const reply of replies) {
  let data: unknown;
  try {
    data = JSON.parse(reply);
  } catch {
    console.log('not JSON: send to a person');
    continue;
  }
  const result = Ticket.safeParse(data);
  console.log(result.success ? `ok: ${result.data.category}` : `wrong field: ${result.error.issues[0]?.path.join('.')}`);
}
```

It prints:

```text
ok: billing
wrong field: category
not JSON: send to a person
```

Structured outputs make the last two replies very unlikely. Keep a path for failure anyway.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Parsing prose with string searches | Ask for a schema. |
| A required field with no answer in the text | Allow `null`. |
| Using output after a cut-off reply | Check `stop_reason` first. |

## Key takeaways

- A schema gives you shape, not truth.
- Always check `stop_reason` before using the result.
- Give the model a way to say it does not know.
