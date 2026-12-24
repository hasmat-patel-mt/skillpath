---
title: "Monoliths and services"
description: "Split a system only when the split pays for itself."
order: 6
minutes: 10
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

## Key takeaways

- Start as one.
- Draw boundaries early.
- Split for a reason you can name.
