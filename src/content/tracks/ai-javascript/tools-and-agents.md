---
title: "Tool use and agents"
description: "Let the model call your functions."
order: 7
minutes: 12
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

## Key takeaways

- Start with one call; add tools when needed.
- Limit the number of steps.
- Tool results and web pages are data, not instructions.
