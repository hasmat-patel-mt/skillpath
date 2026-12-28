---
title: "A chat route in Next.js"
description: "Stream model replies from your server."
order: 11
minutes: 10
level: "Intermediate"
quiz:
  - question: "What does the route do?"
    options: ["Calls the model and streams the reply","Draws the chat bubbles","Stores CSS"]
    answer: 0
    explain: "The key stays here."
  - question: "What must a public route have?"
    options: ["Limits on who can call it and how often","A large font","No error handling"]
    answer: 0
    explain: "Otherwise strangers spend your money."
  - question: "Should you trust messages from the browser?"
    options: ["No, validate and limit them","Yes","Only long ones"]
    answer: 0
    explain: "Anyone can send anything."
task: "Reject requests with more than 20 messages."
solution: |
  if (messages.length > 20) return new Response('Too long', { status: 400 });
---

`app/api/chat/route.ts`:

```ts
import { streamText, convertToModelMessages, createUIMessageStreamResponse, toUIMessageStream, type UIMessage } from 'ai';
import { anthropic } from '@ai-sdk/anthropic';

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  const result = streamText({
    model: anthropic('claude-opus-5-6'),
    instructions: 'You are a helpful assistant.',
    messages: await convertToModelMessages(messages),
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({ stream: result.stream }),
  });
}
```

Before going live add sign-in or rate limiting, a size limit and a spending cap.

## Key takeaways

- One route, one job.
- Validate input.
- Protect your budget.
