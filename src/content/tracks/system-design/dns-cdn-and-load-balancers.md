---
title: "DNS, CDNs and load balancers"
description: "Get each request to a healthy place close to the user."
order: 5
minutes: 17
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

## Worked example

Save the `roundRobin` function above as `round-robin.ts`, and this beside it as `balancer.mjs`. Run `node balancer.mjs`:

```js
import { createServer } from 'node:http';
import { roundRobin } from './round-robin.ts';

// three copies of one app, each answering with its name
const servers = await Promise.all(['A', 'B', 'C'].map(async (name) => {
  const app = createServer((request, response) => response.end(name));
  await new Promise((resolve) => app.listen(0, resolve));
  return { app, url: `http://localhost:${app.address().port}` };
}));

const pick = roundRobin(servers);

// if one does not answer, try the next
async function balance() {
  for (let tried = 0; tried < servers.length; tried++) {
    try {
      const response = await fetch(pick().url, { signal: AbortSignal.timeout(1000) });
      return await response.text();
    } catch {}
  }
  return 'no server';
}

async function sendSix() {
  const answers = [];
  for (let i = 0; i < 6; i++) answers.push(await balance());
  return answers.join(' ');
}

const stop = (server) => { server.app.close(); server.app.closeAllConnections(); };

console.log('all up:   ', await sendSix());
stop(servers[1]);
console.log('B is down:', await sendSix());
servers.forEach(stop);
```

You should see:

```text
all up:    A B C A B C
B is down: A C A C A C
```

When B stops, its turns go to the next server and nobody gets an error. A real balancer also checks health on a schedule, so visitors do not wait to find out.

The whole path of a request:

```text
browser -> DNS            finds the address
        -> CDN            answers for files it already has
        -> load balancer  -> app A | app B | app C -> database
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Expecting a DNS change at once | Old answers live until the TTL ends. Lower it a day before a move. |
| Old styles after a release | Put a version in the file name before caching it for long. |
| One load balancer with no spare | It is a single point of failure. Run two. |

## Key takeaways

- Cache close to users.
- Send traffic only to healthy servers.
- The balancer must not be a single point of failure.
