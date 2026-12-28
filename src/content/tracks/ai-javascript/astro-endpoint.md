---
title: "An AI endpoint in Astro"
description: "Add one AI feature to a content site."
order: 12
minutes: 9
level: "Intermediate"
quiz:
  - question: "What lets an endpoint run on each request in a static Astro site?"
    options: ["export const prerender = false, with an adapter","A new font","client:load"]
    answer: 0
    explain: "Otherwise it runs once at build time."
  - question: "Why not call the model at build time for user questions?"
    options: ["The question does not exist yet","Builds cannot use JavaScript","It is forbidden by HTML"]
    answer: 0
    explain: "It needs a server."
  - question: "What should the endpoint return for bad input?"
    options: ["Status 400","Status 200","Nothing"]
    answer: 0
    explain: "Say what was wrong."
task: "Add a Summarise button to an article page that calls the endpoint."
solution: |
  const res = await fetch('/api/summary', { method: 'POST', body: JSON.stringify({ text }) });
  const { summary } = await res.json();
---

```bash
npx astro add node
```

`src/pages/api/summary.ts`:

```ts
import type { APIRoute } from 'astro';
import Anthropic from '@anthropic-ai/sdk';

export const prerender = false;
const client = new Anthropic();

export const POST: APIRoute = async ({ request }) => {
  const { text } = await request.json();
  if (typeof text !== 'string' || text.length > 20000) {
    return new Response('Send up to 20,000 characters.', { status: 400 });
  }

  const response = await client.messages.create({
    model: 'claude-opus-5-6',
    max_tokens: 16000,
    messages: [{ role: 'user', content: `Summarise in three sentences:\n<article>\n${text}\n</article>` }],
  });

  if (response.stop_reason !== 'end_turn') return new Response('Could not summarise.', { status: 502 });
  const summary = response.content.map((b) => (b.type === 'text' ? b.text : '')).join('');
  return Response.json({ summary });
};
```

## Key takeaways

- Content stays static; only the endpoint needs a server.
- Limit input size.
- New to Astro? Take the Astro course.
