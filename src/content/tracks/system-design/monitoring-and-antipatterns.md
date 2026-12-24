---
title: "Monitoring and performance mistakes"
description: "See what the system is doing and recognise common traps."
order: 14
minutes: 11
level: "Intermediate"
quiz:
  - question: "What is chatty I/O?"
    options: ["Many small calls where one would do", "Logs that are written in full sentences", "Two users sending messages at once"]
    answer: 0
    explain: "Each call has a cost, so fetch in batches."
  - question: "What helps follow one request across services?"
    options: ["A shared request ID and tracing", "A larger disk on every server", "A second copy of the code"]
    answer: 0
    explain: "Without it you cannot connect the log lines."
  - question: "What should an alert be based on?"
    options: ["Something users would notice", "Every warning in any log", "The number of code changes"]
    answer: 0
    explain: "Alert on symptoms such as errors and slowness."
task: "Find a loop that runs one query per item and replace it with a single query."
solution: |
  -- instead of: for each order, SELECT * FROM users WHERE id = ?
  SELECT o.id, u.name FROM orders o JOIN users u ON u.id = o.user_id;
---

You cannot fix what you cannot see.

## Three signals

- **Logs:** what happened.
- **Metrics:** how much and how often.
- **Traces:** where one request spent its time.

For a service, start with **latency, traffic, errors and saturation** (how full it is).

## Common mistakes

| Mistake | Looks like | Fix |
|---|---|---|
| Busy database | Heavy logic in queries | Move work to the application |
| Chatty I/O | A query inside a loop | Batch or join |
| Extraneous fetching | Loading far more than shown | Select and paginate |
| No caching | The same work repeated | Cache it |
| Synchronous I/O | Threads waiting | Use asynchronous calls |
| Noisy neighbour | One tenant slows others | Limits and isolation |
| Retry storm | Retries overload a service | Backoff and breakers |

## Set a target

Write down what good means, such as "95% of requests under 300 ms this month". Then you know when to act and when to stop tuning.

## Key takeaways

- Logs, metrics and traces.
- Alert on what users feel.
- Look for work done too often.
