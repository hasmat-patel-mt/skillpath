---
title: "Resilience: retries, idempotency and limits"
description: "Stop one failure from spreading to everything."
order: 12
minutes: 19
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

## Worked example

Save `retry` above as `retry.ts`, `breaker` as `breaker.ts`, and this as `failures.mjs`:

```js
import { breaker } from './breaker.ts';
import { retry } from './retry.ts';

// retry: a call that fails twice, then works
let calls = 0;
async function busyTwice() {
  if (++calls < 3) throw new Error('busy');
  return 'ok';
}
console.log('retry:', await retry(busyTwice), 'on call', calls);

// circuit breaker: stop calling something that is down
let time = 0;
let reached = 0;
async function down() {
  reached++;
  throw new Error('service down');
}
const call = breaker(down, 3, 5000, () => time);
for (let i = 1; i <= 5; i++) console.log('call', i, '->', await call().catch((error) => error.message));
console.log('the service was reached', reached, 'times');
time = 6000;
console.log('6 seconds later ->', await call().catch((error) => error.message));

// idempotency key: the same request twice is one payment
const payments = new Map();
function pay(key, amount) {
  if (!payments.has(key)) payments.set(key, { amount });
  return payments.get(key);
}
pay('order-42', 30);
pay('order-42', 30); // the reply was lost, so the client tried again
console.log('payments made:', payments.size);
```

You should see:

```text
retry: ok on call 3
call 1 -> service down
call 2 -> service down
call 3 -> service down
call 4 -> circuit open
call 5 -> circuit open
the service was reached 3 times
6 seconds later -> service down
payments made: 1
```

After three failures the breaker stops calling, so the broken service can recover. Later it lets one call through to see.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Retrying a payment with no key | Send an idempotency key, or the person may pay twice. |
| Every client retrying at the same moment | Add a random part to the delay, called jitter. |
| Retrying bad input | It will never pass. Retry only errors that may. |

## Key takeaways

- Timeouts, then retries with backoff.
- Make repeats safe.
- Fail fast and keep the core working.
