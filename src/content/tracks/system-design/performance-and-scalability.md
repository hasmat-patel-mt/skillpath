---
title: "Performance, scale, latency and throughput"
description: "Know which problem you have before you solve it."
order: 2
minutes: 15
level: "Intermediate"
quiz:
  - question: "A page is slow even with one user. What kind of problem is it?"
    options: ["Performance", "Scalability", "Availability"]
    answer: 0
    explain: "If it is fast alone and slow under load, it is a scaling problem."
  - question: "What is latency?"
    options: ["The time one request takes", "The requests handled per second", "The share of time it is running"]
    answer: 0
    explain: "Throughput counts how much work is done in a period."
  - question: "Why look at the 95th percentile and not the average?"
    options: ["The average hides the slow requests", "The average is harder to calculate", "Percentiles are always much smaller"]
    answer: 0
    explain: "One in twenty users may be waiting far longer than the mean."
task: "Given ten response times, work out the average and the 95th percentile. Add one very slow request and see which number moves more."
solution: |
  times = [80,90,95,100,100,105,110,120,130,2000] ms
  average = 293 ms        p95 (nearest rank) = 2000 ms
  The average describes nobody: most requests took about 100 ms.
---

**Performance** is how fast it is for one user. **Scalability** is whether it stays fast as load grows.

## Latency and throughput

**Latency** is time per request. **Throughput** is requests per second. Batching can raise throughput while making each request wait longer.

## Percentiles

```ts
export function percentile(values: number[], p: number) {
  const sorted = [...values].sort((a, b) => a - b);
  const rank = Math.ceil((p / 100) * sorted.length);
  return sorted[Math.max(rank - 1, 0)];
}
```

p50 is the typical request. p95 and p99 show what your unluckiest users see.

## Two ways to grow

| | Vertical | Horizontal |
|---|---|---|
| Means | A bigger machine | More machines |
| Good | Simple | Survives one machine failing |
| Limit | The largest machine | Needs stateless parts and balancing |

A **stateless** server keeps nothing between requests, so any copy can answer. Put sessions and files in a shared store.

## Worked example

Save the function above as `percentile.ts`, and this beside it as `percentiles.mjs`. Run `node percentiles.mjs`:

```js
import { percentile } from './percentile.ts';

// 90 quick requests, 8 slow ones and 2 very slow ones, in milliseconds
const times = [...Array(90).fill(40), ...Array(8).fill(300), ...Array(2).fill(2000)];
const average = times.reduce((a, b) => a + b) / times.length;

console.log('average', average);
for (const p of [50, 95, 99]) console.log(`p${p}    `, percentile(times, p));
```

You should see:

```text
average 100
p50     40
p95     300
p99     2000
```

The average is 100 ms, a time no request took. p99 shows the two second wait that the average hides.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Reporting one average | Report p50, p95 and p99. |
| Changing code before measuring | Find where the time goes, then change one thing. |
| Adding servers that each keep their own sessions | Move sessions to a shared store first. |

## Key takeaways

- Measure before tuning.
- Report percentiles.
- Stateless parts are easy to copy.
