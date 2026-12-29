---
title: "Streaming replies"
description: "Show words as they arrive."
order: 5
minutes: 12
quiz:
  - question: "Why stream?"
    options: ["The person sees progress at once","It is always free","It removes errors"]
    answer: 0
    explain: "Long replies feel much faster."
  - question: "What gives you the complete message at the end?"
    options: ["finalMessage()","toString()","close()"]
    answer: 0
    explain: "Check its stop_reason."
  - question: "What should the screen show before the first word?"
    options: ["A waiting state","Nothing at all","An error"]
    answer: 0
    explain: "Silence looks broken."
task: "Stream a reply to the terminal, then print the output token count."
solution: |
  const message = await stream.finalMessage();
  console.log(message.usage.output_tokens);
---

```ts
import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic();

const stream = client.beta.messages.stream({
  model: 'claude-opus-5-6',
  max_tokens: 64000,
  betas: ['server-side-fallback-2026-07-01'],
  fallbacks: 'default',
  messages: [{ role: 'user', content: 'Explain HTTP to a beginner.' }],
});

for await (const event of stream) {
  if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
    process.stdout.write(event.delta.text);
  }
}

const message = await stream.finalMessage();
console.log('\n', message.stop_reason);
```

## Worked example

Practise the loop with a fake stream that has the same event shape. Save as `stream.ts`:

```ts
// the same event shape as the real stream, with no key needed
async function* fakeStream() {
  for (const text of ['HTTP is how ', 'a browser asks ', 'for a page.']) {
    await new Promise((resolve) => setTimeout(resolve, 200));
    yield { type: 'content_block_delta', delta: { type: 'text_delta', text } };
  }
}

let full = '';
for await (const event of fakeStream()) {
  if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
    full += event.delta.text;
    process.stdout.write(event.delta.text);
  }
}
console.log(`\n${full.length} characters`);
```

It prints:

```text
HTTP is how a browser asks for a page.
38 characters
```

When you run it, the words arrive in three pieces.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Waiting for the whole reply before showing | Print each piece. |
| Assuming every event is text | Check both types. |
| No way to stop | Give the person a stop button. |

## Key takeaways

- Stream anything long.
- Still check the final `stop_reason`.
- Let people stop a reply they do not need.
