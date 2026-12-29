---
title: "The AI SDK"
description: "One TypeScript interface for many model providers."
order: 9
minutes: 13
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

## Worked example

Keep `execute` as a plain function, so you can run it without the library. Save as `weather.ts`:

```ts
const temperatures: Record<string, number> = { Pune: 29, London: 6 };

export async function weather({ city }: { city: string }) {
  const temperature = temperatures[city];
  return temperature === undefined ? { error: `No data for ${city}` } : { city, temperature };
}

console.log(await weather({ city: 'Pune' }));
console.log(await weather({ city: 'Atlantis' }));
```

It prints:

```text
{ city: 'Pune', temperature: 29 }
{ error: 'No data for Atlantis' }
```

Then write `execute: weather` in the tool.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Copying code from an older major version | Check your installed version. |
| Logic written inside the route | Put it in functions. |
| No limit on steps | Keep `stopWhen`. |

## Key takeaways

- Learn the raw calls first.
- Pick a library for a reason.
- Always limit steps.
