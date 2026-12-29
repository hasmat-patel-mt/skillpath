---
title: "Queues and background jobs"
description: "Do slow work later, and survive bursts."
order: 10
minutes: 16
level: "Intermediate"
quiz:
  - question: "Which work suits a background job?"
    options: ["Sending a confirmation email", "Checking the password at sign-in", "Showing the page the user asked for"]
    answer: 0
    explain: "The user does not need to wait for it."
  - question: "What is back pressure?"
    options: ["Slowing producers when consumers fall behind", "Saving a copy of the queue every night", "Sending each message two times over"]
    answer: 0
    explain: "Without it, the queue grows until something breaks."
  - question: "Why must a job be safe to run twice?"
    options: ["Queues can deliver a message again", "Workers always run jobs in pairs", "The first run is only a practice"]
    answer: 0
    explain: "If a worker crashes before confirming, the message returns."
task: "Make the queue refuse new jobs when it holds 100, and tell the caller."
solution: |
  if (jobs.length >= limit) return false;  // the caller can reply 429 or retry later
  jobs.push(job);
  return true;
---

A queue holds work between the part that asks and the part that does it.

```text
web server -> [ queue ] -> worker -> email, images, reports
```

## A bounded queue

```ts
export function createQueue<T>(limit: number) {
  const jobs: T[] = [];
  return {
    add(job: T) {
      if (jobs.length >= limit) return false;
      jobs.push(job);
      return true;
    },
    take: () => jobs.shift(),
    size: () => jobs.length,
  };
}
```

Real systems use a service such as RabbitMQ, Amazon SQS or Kafka, so jobs survive a restart.

## Two kinds of trigger

- **Event-driven:** something happened, such as an upload.
- **Scheduled:** every night at two.

## Getting the result back

Return `202 Accepted` with a job ID, then let the client poll, or notify it when the work is done.

## Failures

Retry with a delay, and after a few attempts move the job to a **dead letter queue** for a person to inspect. Watch how old the oldest waiting job is.

## Worked example

Save the `createQueue` function above as `queue.ts`, and this beside it as `worker.mjs`. Run `node worker.mjs`:

```js
import { createQueue } from './queue.ts';

const queue = createQueue(3);
for (const id of ['welcome', 'invoice', 'broken', 'report']) {
  console.log(id.padEnd(8), queue.add({ id, tries: 0 }) ? 'queued' : 'refused: the queue is full');
}

async function send(job) {
  if (job.id === 'broken') throw new Error('bad address');
}

const deadLetters = [];
let job;
while ((job = queue.take())) {
  try {
    await send(job);
    console.log(job.id.padEnd(8), 'done');
  } catch (error) {
    job.tries++;
    console.log(job.id.padEnd(8), `failed, try ${job.tries}: ${error.message}`);
    if (job.tries < 3) queue.add(job); // a real worker waits first
    else deadLetters.push(job.id);
  }
}
console.log('dead letters:', deadLetters.join(', '));
```

You should see:

```text
welcome  queued
invoice  queued
broken   queued
report   refused: the queue is full
welcome  done
invoice  done
broken   failed, try 1: bad address
broken   failed, try 2: bad address
broken   failed, try 3: bad address
dead letters: broken
```

The fourth job is refused, which is better than running out of memory. The broken job is tried three times and then set aside.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Keeping the queue in memory in production | Use a queue service, so a restart loses nothing. |
| Sending the same email twice | Make each job safe to run again. |
| Retrying for ever | Stop after a few tries and keep the job for a person. |

## Key takeaways

- Do not make users wait for slow side work.
- Limit the queue.
- Make jobs safe to repeat.
