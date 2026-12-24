---
title: "Advanced: performance and reliability"
description: "Measure first, then fix what actually limits you."
order: 14
minutes: 11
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

## Key takeaways

- Measure, change, measure.
- Every dependency will fail some day.
- Retries need idempotency.
