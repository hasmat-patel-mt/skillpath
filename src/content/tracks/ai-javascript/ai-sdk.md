---
title: "The AI SDK"
description: "One TypeScript interface for many model providers."
order: 9
minutes: 10
level: "Intermediate"
quiz:
  - question: "What is the AI SDK mainly for?"
    options: ["Using models from TypeScript apps and interfaces","Editing images","Hosting databases"]
    answer: 0
    explain: "It also has hooks for chat screens."
  - question: "Which package connects it to Claude?"
    options: ["@ai-sdk/anthropic","@ai-sdk/css","claude-css"]
    answer: 0
    explain: "Install it with the ai package."
  - question: "Why set a step limit with tools?"
    options: ["So a loop cannot run forever","To change the font","To cache images"]
    answer: 0
    explain: "Each step costs money."
task: "Add a second tool and ask a question that needs both."
solution: |
  tools: { price: priceTool, stock: stockTool },
  stopWhen: isStepCount(5),
---

```bash
npm install ai @ai-sdk/anthropic zod
```

```ts
import { generateText, tool, isStepCount } from 'ai';
import { anthropic } from '@ai-sdk/anthropic';
import { z } from 'zod';

const { text } = await generateText({
  model: anthropic('claude-opus-5-6'),
  instructions: 'You are a short, helpful assistant.',
  prompt: 'Is it warm in Pune?',
  tools: {
    weather: tool({
      description: 'Get the weather in a city',
      inputSchema: z.object({ city: z.string() }),
      execute: async ({ city }) => ({ city, temperature: 29 }),
    }),
  },
  stopWhen: isStepCount(5),
});
console.log(text);
```

This library changes between major versions, so check [ai-sdk.dev](https://ai-sdk.dev/docs) against the version you installed. Keep it up to date when you use a new model.

## When to use which

The provider's own SDK gives you every feature first. The AI SDK is handy for chat interfaces and for switching providers. **Mastra** and **LangChain.js** add workflows and memory for larger agents.

## Key takeaways

- Learn the raw calls first.
- Pick a library for a reason.
- Always limit steps.
