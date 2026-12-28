---
title: "Your first model call"
description: "Send a message from TypeScript and read the reply."
order: 3
minutes: 10
quiz:
  - question: "What does the API remember between requests?"
    options: ["Nothing, you send the history","Your last ten chats","Everything from today"]
    answer: 0
    explain: "The Messages API is stateless."
  - question: "What does stop_reason max_tokens mean?"
    options: ["The reply was cut off","The key expired","The model refused"]
    answer: 0
    explain: "Treat the reply as incomplete."
  - question: "Why check the type of each content block?"
    options: ["A reply can hold several kinds","TypeScript cannot print text","Blocks are encrypted"]
    answer: 0
    explain: "Text is only one kind."
task: "Make it a two-turn chat: add the reply to the messages array and ask a follow-up."
solution: |
  messages.push({ role: 'assistant', content: response.content });
  messages.push({ role: 'user', content: 'Explain that to a beginner.' });
---

These lessons use Claude. The ideas carry over to other providers.

```bash
npm install @anthropic-ai/sdk zod
ant auth login   # or set ANTHROPIC_API_KEY
```

The `ant` command line tool has a [quickstart](https://platform.claude.com/docs/en/cli-sdks-libraries/cli/quickstart). API use is billed to your Claude Console account.

```ts
import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic();

const response = await client.beta.messages.create({
  model: 'claude-opus-5-6',
  max_tokens: 16000,
  betas: ['server-side-fallback-2026-07-01'],
  fallbacks: 'default',
  messages: [{ role: 'user', content: 'What is an API?' }],
});

if (response.stop_reason === 'refusal') {
  console.log('The model declined this request.');
} else {
  for (const block of response.content) {
    if (block.type === 'text') console.log(block.text);
  }
}
```

`fallbacks` lets the API retry a declined request on another model. It is a beta feature.

## Key takeaways

- Send the whole conversation each time.
- Check `stop_reason` before using a reply.
- `usage` on the response shows what you pay for.
