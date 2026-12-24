---
title: "Resilience: retries, idempotency and limits"
description: "Stop one failure from spreading to everything."
order: 12
minutes: 14
level: "Advanced"
quiz:
  - question: "What does an idempotent operation mean?"
    options: ["Repeating it has the same effect as once", "It can only ever be run a single time", "It always takes the same time to run"]
    answer: 0
    explain: "It makes retrying safe."
  - question: "Why wait longer between each retry?"
    options: ["To give the failing service room to recover", "To make the error message easier to read", "To keep the request in the browser cache"]
    answer: 0
    explain: "Instant retries from many callers cause a retry storm."
  - question: "What does an open circuit breaker do?"
    options: ["Fails fast without calling", "Sends twice as many calls", "Restarts the other service"]
    answer: 0
    explain: "After a pause it lets a trial request through."
task: "Add jitter to retry so that many callers do not wait exactly the same time."
solution: |
  const delay = baseMs * 2 ** attempt;
  await sleep(delay / 2 + Math.random() * (delay / 2));
---

Failures are normal. The aim is to keep them small.

## Retry with backoff

```ts
export async function retry<T>(work: () => Promise<T>, attempts = 3, baseMs = 100) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await work();
    } catch (error) {
      if (attempt + 1 >= attempts) throw error;
      await new Promise((resolve) => setTimeout(resolve, baseMs * 2 ** attempt));
    }
  }
}
```

Retry only errors that may pass, and only operations that are safe to repeat. For payments, send an **idempotency key** so the server can spot a repeat.

## Circuit breaker

```ts
export function breaker<T>(work: () => Promise<T>, limit = 3, coolMs = 5000, now = Date.now) {
  let failures = 0;
  let openedAt = 0;
  return async () => {
    if (failures >= limit && now() - openedAt < coolMs) throw new Error('circuit open');
    try {
      const result = await work();
      failures = 0;
      return result;
    } catch (error) {
      failures++;
      openedAt = now();
      throw error;
    }
  };
}
```

## Also useful

- **Throttling:** limit how often one caller may ask.
- **Bulkhead:** separate resources so one busy part cannot use them all.
- **Compensating action:** undo earlier steps when a later one fails.
- **Graceful degradation:** drop the extras, keep the main task.

## Key takeaways

- Timeouts, then retries with backoff.
- Make repeats safe.
- Fail fast and keep the core working.
