---
title: "A chat route in Next.js"
description: "Stream model replies from your server."
order: 11
minutes: 15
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

## Worked example

Refuse heavy use and huge messages before the model is called.

`guard.ts`:

```ts
const seen = new Map<string, number[]>();

export function tooMany(user: string, now = Date.now(), limit = 5, windowMs = 60_000): boolean {
  const recent = (seen.get(user) ?? []).filter((time) => now - time < windowMs);
  recent.push(now);
  seen.set(user, recent);
  return recent.length > limit;
}

export async function guard(request: Request, user: string): Promise<Response | null> {
  if (tooMany(user)) return new Response('Too many requests. Wait a minute.', { status: 429 });
  const body = await request.clone().text();
  if (body.length > 50_000) return new Response('Message too long.', { status: 413 });
  return null; // go ahead
}
```

`guard.test.ts`:

```ts
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { guard } from './guard.ts';

const request = (body: string) => new Request('http://localhost/api/chat', { method: 'POST', body });

test('the sixth request in a minute is refused', async () => {
  for (let i = 0; i < 5; i++) assert.equal(await guard(request('hi'), 'asha'), null);
  assert.equal((await guard(request('hi'), 'asha'))?.status, 429);
});

test('a very long body is refused', async () => {
  assert.equal((await guard(request('x'.repeat(50_001)), 'ravi'))?.status, 413);
});
```

Both tests pass. In the route: `const refused = await guard(req, userId); if (refused) return refused;`. Take `userId` from sign-in, never from the message. This counts in memory, so it does not work across several servers or on serverless hosting; use a shared store there.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Trusting a user id sent by the browser | Take it from the session. |
| No size limit | Refuse long bodies. |
| An open route in production | Require sign-in or limit it hard. |

## Key takeaways

- One route, one job.
- Validate input.
- Protect your budget.
