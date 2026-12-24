---
title: "Your first model call"
description: "Send a message from TypeScript and read the reply properly."
order: 2
minutes: 10
quiz:
  - question: "Why do you check the type of each content block before reading text?"
    options: ["A reply can hold several kinds of block", "The text arrives encrypted by default", "TypeScript cannot print plain strings"]
    answer: 0
    explain: "Replies can contain thinking and tool use blocks as well as text."
  - question: "What does the API remember between two requests?"
    options: ["Nothing, so you send the history again", "The last ten messages of each API key", "Everything said during the same day"]
    answer: 0
    explain: "The Messages API is stateless. Your code keeps the conversation."
  - question: "What does a stop_reason of max_tokens mean?"
    options: ["The reply was cut off at your limit", "Your account has run out of credit", "The prompt was too long to accept"]
    answer: 0
    explain: "Treat the output as incomplete. Raise max_tokens or ask for something shorter."
task: "Turn the single question into a two-turn chat: ask a question, add the reply to the messages array, then ask a follow-up that only makes sense with the history."
solution: |
  const messages: Anthropic.MessageParam[] = [
    { role: 'user', content: 'Name one Astro feature.' },
  ];
  const first = await client.messages.create({ model, max_tokens: 16000, messages });
  messages.push({ role: 'assistant', content: first.content });
  messages.push({ role: 'user', content: 'Explain it to a beginner.' });
  const second = await client.messages.create({ model, max_tokens: 16000, messages });
---

This course uses the Claude API and its TypeScript SDK. The ideas (messages, tools, retrieval, evals) carry over to other providers; the method names do not.

## Set up

```bash
npm install @anthropic-ai/sdk zod
```

Sign in with the Anthropic CLI, or set an API key from the Claude Console. API use is billed to your Console account. See the [CLI quickstart](https://platform.claude.com/docs/en/cli-sdks-libraries/cli/quickstart).

```bash
ant auth login   # or set ANTHROPIC_API_KEY
```

Never put a key in your source code or in code that runs in the browser.

## Send a message

```ts
import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic(); // finds your credentials itself
const model = 'claude-opus-5-6';

const response = await client.messages.create({
  model,
  max_tokens: 16000,
  system: 'You answer for people new to programming. Be brief.',
  messages: [{ role: 'user', content: 'What is an API?' }],
});

for (const block of response.content) {
  if (block.type === 'text') console.log(block.text);
}
console.log(response.stop_reason, response.usage);
```

- `system` sets the role and standing rules.
- `messages` is the conversation, oldest first.
- `max_tokens` caps everything the model writes, including its thinking. Do not set it tight.
- `usage` tells you what you will pay for.

## Check why it stopped

| `stop_reason` | What to do |
|---|---|
| `end_turn` | The reply is complete |
| `max_tokens` | It was cut off: do not use it as if complete |
| `tool_use` | The model wants a tool (lesson 6) |
| `refusal` | The request was declined: show a sensible message |

## Add a fallback

A safety check can sometimes decline a harmless request. A fallback lets the API retry it on another model inside the same call. It is a beta feature, so it goes through `client.beta`:

```ts
const response = await client.beta.messages.create({
  model,
  max_tokens: 16000,
  betas: ['server-side-fallback-2026-07-01'],
  fallbacks: 'default',
  messages: [{ role: 'user', content: 'What is an API?' }],
});
```

Later lessons leave this out to keep examples short. Keep it in real code.

## Key takeaways

- The API is stateless: your code holds the history.
- Read blocks by `type`, and always check `stop_reason`.
- Credentials stay on the server.
