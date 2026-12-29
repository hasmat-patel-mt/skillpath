---
title: "Monitoring and performance mistakes"
description: "See what the system is doing and recognise common traps."
order: 14
minutes: 16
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

## Worked example

The most common slow page: a query inside a loop. Save as `chatty.mjs`:

```js
import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync(':memory:');
db.exec(`CREATE TABLE author (id INTEGER PRIMARY KEY, name TEXT);
  CREATE TABLE post (id INTEGER PRIMARY KEY, author INTEGER, title TEXT);`);
for (let i = 1; i <= 50; i++) {
  db.prepare('INSERT INTO author VALUES (?, ?)').run(i, `author ${i}`);
  db.prepare('INSERT INTO post VALUES (?, ?, ?)').run(i, i, `post ${i}`);
}

let queries = 0;
function all(sql, ...values) {
  queries++;
  return db.prepare(sql).all(...values);
}

// chatty: one query for the list, then one for every row
for (const post of all('SELECT * FROM post')) all('SELECT name FROM author WHERE id = ?', post.author);
console.log('a query inside a loop:', queries, 'queries');

queries = 0;
all('SELECT post.title, author.name FROM post JOIN author ON author.id = post.author');
console.log('one join:             ', queries, 'query');
```

You should see:

```text
a query inside a loop: 51 queries
one join:              1 query
```

If each trip to the database takes 2 ms, 51 queries cost about 100 ms and one costs 2 ms.

A log line is most useful as fields you can search:

```json
{"time":"2026-12-29T10:15:02Z","level":"error","request":"a1f3","route":"/checkout","ms":2140,"message":"payment service timed out"}
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Alerts that nobody acts on | Alert on what users feel: errors and slowness. |
| Passwords or tokens in logs | Never log secrets or personal data you do not need. |
| No request ID | Give each request one and pass it to every service. |

## Key takeaways

- Logs, metrics and traces.
- Alert on what users feel.
- Look for work done too often.
