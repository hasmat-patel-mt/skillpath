---
title: "Shipping: errors, safety and monitoring"
description: "What separates a demo from a feature people can rely on."
order: 14
minutes: 15
level: "Intermediate"
quiz:
  - question: "What does the SDK already do when you are rate limited?"
    options: ["Retries a couple of times with a delay", "Moves the request to another account", "Returns an empty reply with no error"]
    answer: 0
    explain: "The default is two retries. Do not wrap it in another retry loop without need."
  - question: "What is prompt injection?"
    options: ["Text in the input that tries to steer the model", "A prompt that is added twice by a bug", "A request larger than the context window"]
    answer: 0
    explain: "It can arrive in a web page, an email or a document the model reads."
  - question: "Why is a cache hit rate of zero worth a look?"
    options: ["Something early in the prompt keeps changing", "The account has caching switched off", "The replies are too long to be stored"]
    answer: 0
    explain: "Caching matches an exact prefix. A timestamp at the top breaks it."
task: "List what you would log for each request so that you could explain a complaint a week later, without storing more personal data than you need."
solution: |
  Request id, time, feature, model and prompt version
  Input, output and cache token counts; duration
  stop_reason, tools called, errors
  A reference to the input rather than a copy where possible,
  with a set date for deleting it
---

## Handle errors by type

```ts
try {
  await answer(question);
} catch (error) {
  if (error instanceof Anthropic.RateLimitError) showMessage('Busy. Try again in a moment.');
  else if (error instanceof Anthropic.APIError) log(error.status, error.message);
  else throw error;
}
```

The SDK retries rate limits and server errors on its own. Decide what the user sees when it still fails.

## Contain untrusted text

Anything the model reads can contain instructions. You cannot rely on a prompt to block them all, so limit what a bad instruction could do:

- Give tools the smallest access that works.
- Require approval for actions that send, delete or spend.
- Treat output as untrusted: escape it before showing it as HTML.

## Cache what repeats

```ts
const response = await client.messages.create({
  model: 'claude-opus-5-6',
  max_tokens: 16000,
  system: [{ type: 'text', text: handbook, cache_control: { type: 'ephemeral' } }],
  messages: [{ role: 'user', content: question }],
});
console.log(response.usage.cache_read_input_tokens);
```

Put what never changes first. Short prefixes are not cached; the minimum depends on the model.

## Watch it in production

Track errors, latency, cost per task and how often people correct or abandon the output. Sample real conversations (with permission) and feed the failures back into your evals.

## Where to go next

Build one small tool for yourself and take it through every lesson: a tool, retrieval, twenty eval cases, then a limit on what it can cost in a day.

## Worked example

A daily spending cap. Save as `budget.ts`:

```ts
class DailyBudget {
  limit: number;
  spent = 0;
  day = '';

  constructor(limit: number) {
    this.limit = limit;
  }

  allow(estimate: number, now = new Date()): boolean {
    const today = now.toISOString().slice(0, 10);
    if (today !== this.day) [this.day, this.spent] = [today, 0];
    if (this.spent + estimate > this.limit) return false;
    this.spent += estimate;
    return true;
  }
}

const budget = new DailyBudget(0.05); // dollars a day
const monday = new Date('2026-12-28T10:00:00Z');

for (let i = 1; i <= 4; i++) console.log('request', i, budget.allow(0.018, monday) ? 'sent' : 'blocked');
console.log('next day', budget.allow(0.018, new Date('2026-12-29T10:00:00Z')) ? 'sent' : 'blocked');
```

It prints:

```text
request 1 sent
request 2 sent
request 3 blocked
request 4 blocked
next day sent
```

This keeps the total in memory. With more than one server, or after a restart, you need a shared store.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| No limit on spending | Set one before launch. |
| Showing the raw error to users | Show a plain message, and log the detail. |
| Writing model output into the page as HTML | Escape it. |

## Key takeaways

- Plan the failure path before launch.
- Limit what the model can do, not only what you tell it.
- Production failures become eval cases.
