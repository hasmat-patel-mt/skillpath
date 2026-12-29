---
title: "Tool use and agents"
description: "Let the model call your functions."
order: 7
minutes: 15
level: "Intermediate"
quiz:
  - question: "Who runs a tool?"
    options: ["Your code","The browser's cache","The model, on its own"]
    answer: 0
    explain: "The model asks; your code decides and runs."
  - question: "Which tool call needs a person's approval?"
    options: ["One that sends money or deletes data","Reading the time","Adding two numbers"]
    answer: 0
    explain: "Guard actions that are hard to undo."
  - question: "What is an agent?"
    options: ["A model that chooses tools over several steps","A CSS framework","A database index"]
    answer: 0
    explain: "Use one only when the steps cannot be fixed in advance."
task: "Add a tool that looks up an order by its number from a small array."
solution: |
  const findOrder = betaZodTool({
    name: 'find_order',
    description: 'Find an order by its number',
    inputSchema: z.object({ number: z.string() }),
    run: ({ number }) => JSON.stringify(orders.find((o) => o.number === number) ?? 'not found'),
  });
---

```ts
import Anthropic from '@anthropic-ai/sdk';
import { betaZodTool } from '@anthropic-ai/sdk/helpers/beta/zod';
import { z } from 'zod';

const client = new Anthropic();

const getPrice = betaZodTool({
  name: 'get_price',
  description: 'Get the price of a hosting plan',
  inputSchema: z.object({ plan: z.enum(['basic', 'pro']) }),
  run: ({ plan }) => (plan === 'basic' ? '5 USD a month' : '15 USD a month'),
});

const message = await client.beta.messages.toolRunner({
  model: 'claude-opus-5-6',
  max_tokens: 16000,
  max_iterations: 5,
  betas: ['server-side-fallback-2026-07-01'],
  fallbacks: 'default',
  tools: [getPrice],
  messages: [{ role: 'user', content: 'How much is the pro plan?' }],
});

console.log(message.stop_reason, message.content);
```

The tool runner is in beta. It runs the loop: the model asks, your function answers, the model continues.

## Worked example

Keep the tool’s work in a plain function and test it.

`price.ts`:

```ts
import { z } from 'zod';

const Input = z.object({ plan: z.enum(['basic', 'pro']) });
const prices = { basic: '5 USD a month', pro: '15 USD a month' };

export function getPrice(input: unknown): string {
  const parsed = Input.safeParse(input);
  // say what to try next: the model reads this and can correct itself
  return parsed.success ? prices[parsed.data.plan] : 'Unknown plan. The plans are basic and pro.';
}
```

`price.test.ts`:

```ts
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getPrice } from './price.ts';

test('a known plan', () => assert.equal(getPrice({ plan: 'pro' }), '15 USD a month'));
test('an unknown plan', () => assert.match(getPrice({ plan: 'gold' }), /basic and pro/));
test('no arguments at all', () => assert.match(getPrice(undefined), /Unknown plan/));
```

`node --test` passes three tests. Call `getPrice` from the tool’s `run`.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| A tool that throws on odd input | Return a message the model can act on. |
| A vague description | Say when to use it. |
| A tool that spends money with no approval | Ask a person first. |

## Key takeaways

- Start with one call; add tools when needed.
- Limit the number of steps.
- Tool results and web pages are data, not instructions.
