---
title: "Monoliths and services"
description: "Split a system only when the split pays for itself."
order: 6
minutes: 14
level: "Intermediate"
quiz:
  - question: "What is a good default for a new product?"
    options: ["One well organised application", "A service for every database table", "A separate team for every button"]
    answer: 0
    explain: "Splitting early adds network failures and deployment work."
  - question: "What is a real reason to split out a service?"
    options: ["One part must scale or ship on its own", "The code has more than one folder", "Another company uses many services"]
    answer: 0
    explain: "The split should solve a problem you have."
  - question: "What is service discovery for?"
    options: ["Finding where a service is running now", "Choosing a name for a new feature", "Testing a service before release"]
    answer: 0
    explain: "Instances come and go, so their addresses change."
task: "Take an online shop. Draw it as one application with modules, then mark the one part you would split first and why."
solution: |
  modules: catalogue, cart, orders, payments, email
  split first: email or image processing
  why: slow, can happen later, and a failure must not stop orders
---

A **monolith** is one application you deploy together. **Microservices** are many small ones that talk over the network.

## Compare them

| | Monolith | Services |
|---|---|---|
| Calls between parts | A function call | A network request that can fail |
| Releasing | All at once | Each on its own |
| Data | One database | Each service owns its data |
| Debugging | One place | Needs tracing across services |

## A middle way

A **modular monolith** has clear boundaries inside one application. You get most of the order and few of the network problems, and a module can be split out later.

## If you split

- Give each service its own data.
- Find instances with service discovery, often built into the platform.
- Set a timeout on every call.
- Decide what the user sees when one service is down.

## Worked example

The same function, called directly and then over the network. Save as `services.mjs`:

```js
import { createServer } from 'node:http';

const price = () => 12;

// the same function, now behind the network
let delay = 50;
const service = createServer((request, response) => setTimeout(() => response.end(String(price())), delay));
await new Promise((resolve) => service.listen(0, resolve));
const url = `http://localhost:${service.address().port}`;

async function remotePrice() {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(1000) });
    return Number(await response.text());
  } catch (error) {
    return error.name === 'TimeoutError' ? 'unknown: too slow' : 'unknown: not reachable';
  }
}

console.log('function call:', price());
console.log('network call: ', await remotePrice());

delay = 3000;
console.log('service slow: ', await remotePrice());

service.close();
service.closeAllConnections();
console.log('service down: ', await remotePrice());
```

You should see:

```text
function call: 12
network call:  12
service slow:  unknown: too slow
service down:  unknown: not reachable
```

The direct call always answered. The network call needed a plan for “slow” and another for “gone”.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| A call with no timeout | One slow service then holds up everything that waits for it. |
| Services that share one database | Neither can change alone. Give each its own data. |
| Splitting before the boundaries are clear | Draw them inside one application first. |

## Key takeaways

- Start as one.
- Draw boundaries early.
- Split for a reason you can name.
