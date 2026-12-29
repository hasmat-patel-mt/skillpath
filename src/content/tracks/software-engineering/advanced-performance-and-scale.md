---
title: "Advanced: performance and reliability"
description: "Measure first, then fix what actually limits you."
order: 14
minutes: 14
level: "Advanced"
quiz:
  - question: "A page is slow. What do you do first?"
    options: ["Measure where the time goes", "Add a cache in front of it", "Rewrite it in a faster language"]
    answer: 0
    explain: "Guessing often optimises a part that was never the problem."
  - question: "Why set a timeout on a call to another service?"
    options: ["One stuck service should not stall yours", "Timeouts make the other service faster", "Calls without them cannot return data"]
    answer: 0
    explain: "Without limits, waiting requests pile up until everything stops."
  - question: "What makes an operation safe to retry?"
    options: ["Doing it twice has the same effect as once", "It is written inside a try and catch block", "It runs on more than one server at once"]
    answer: 0
    explain: "Retrying a payment that is not idempotent can charge twice."
task: "A list page runs one query for the list and one more for each of 50 rows. Name the problem and write the single query that replaces them."
solution: |
  This is the N+1 query problem.
  SELECT orders.id, customers.name
  FROM orders
  JOIN customers ON customers.id = orders.customer_id
  ORDER BY orders.id DESC
  LIMIT 50;
---

## Find the limit

Record how long requests take, including the slowest 5%, not only the average. Profile, find the biggest cost, change one thing and measure again.

## Usual suspects

- A query inside a loop.
- A missing index.
- Sending far more data than the screen shows.
- Waiting on calls one after another that could run together.

```ts
const [user, orders] = await Promise.all([getUser(id), getOrders(id)]);
```

## Stay up when something else is down

- Time out every outside call.
- Retry only safe operations, with growing delays.
- Show a reduced page instead of an error where you can.
- Limit how much one user can ask for.

## Worked example

Two measurements worth making. Save as `slow.mjs`:

```js
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const getUser = () => wait(200);
const getOrders = () => wait(200);

let start = performance.now();
await getUser();
await getOrders();
console.log('one after another:', Math.round((performance.now() - start) / 100) * 100, 'ms');

start = performance.now();
await Promise.all([getUser(), getOrders()]);
console.log('together:         ', Math.round((performance.now() - start) / 100) * 100, 'ms');

// the slowest 5%: what an average hides
const times = [...Array(94).fill(80), ...Array(6).fill(1200)].sort((a, b) => a - b);
console.log('average', times.reduce((a, b) => a + b) / times.length, 'ms');
console.log('95th percentile', times[Math.ceil(times.length * 0.95) - 1], 'ms');
```

```text
one after another: 400 ms
together:          200 ms
average 147.2 ms
95th percentile 1200 ms
```

Running the two calls together halves the wait. And the average of 147 ms hides that one request in twenty takes 1.2 seconds.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Watching only the average | Look at the 95th and 99th percentile. |
| Running together calls that depend on each other | Only independent ones. |
| Adding a cache before measuring | Find the cost first. |

## Key takeaways

- Measure, change, measure.
- Every dependency will fail some day.
- Retries need idempotency.
