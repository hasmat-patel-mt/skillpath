---
title: "DNS, CDNs and load balancers"
description: "Get each request to a healthy place close to the user."
order: 5
minutes: 12
level: "Intermediate"
quiz:
  - question: "What is a CDN best at?"
    options: ["Serving files from near the user", "Storing the only copy of orders", "Running database transactions"]
    answer: 0
    explain: "It caches content at many locations."
  - question: "What can a layer 7 load balancer do that layer 4 cannot?"
    options: ["Route by the address path", "Accept network connections", "Spread traffic over servers"]
    answer: 0
    explain: "It reads the HTTP request."
  - question: "Why are health checks needed?"
    options: ["To stop sending traffic to a broken server", "To make each server run a little faster", "To encrypt the traffic between servers"]
    answer: 0
    explain: "A balancer must know which servers can answer."
task: "Extend the round robin picker so it skips unhealthy servers, and returns null when none are healthy."
solution: |
  const healthy = servers.filter((s) => s.healthy);
  if (healthy.length === 0) return null;
  return healthy[next++ % healthy.length];
---

Before your code runs, a request has to find it.

## DNS

DNS turns a name into an address. Answers are cached for a time (the TTL), so changes are not instant.

## CDN

A content delivery network keeps copies near users.

- **Pull:** the CDN fetches a file from you on the first request.
- **Push:** you upload files to it ahead of time.

Give files with a version in the name a long cache time.

## Load balancers

A balancer spreads requests over servers.

```ts
export function roundRobin<T>(servers: T[]) {
  let next = 0;
  return () => servers[next++ % servers.length];
}
```

| Method | Sends to |
|---|---|
| Round robin | Each in turn |
| Least connections | The least busy |
| Hash of a key | The same server for the same key |

**Layer 4** works with connections. **Layer 7** understands HTTP and can route `/api` and `/images` differently. A **reverse proxy** such as nginx can do this too, along with HTTPS and caching. The balancer itself needs a spare.

## Key takeaways

- Cache close to users.
- Send traffic only to healthy servers.
- The balancer must not be a single point of failure.
