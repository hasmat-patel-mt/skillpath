---
title: "How parts talk to each other"
description: "Pick a protocol and style for each conversation."
order: 11
minutes: 10
level: "Intermediate"
quiz:
  - question: "What does TCP give that UDP does not?"
    options: ["Ordered and reliable delivery", "Smaller and faster packets", "A web page layout for data"]
    answer: 0
    explain: "UDP sends without promising arrival."
  - question: "Which is common for calls between internal services?"
    options: ["gRPC", "DNS", "CSS"]
    answer: 0
    explain: "It uses compact messages with a defined schema."
  - question: "What must every network call have?"
    options: ["A timeout", "A colour", "A logo"]
    answer: 0
    explain: "Without one, a stuck service can stall everything behind it."
task: "For a shop, choose a style for: the public API, the call from orders to payments, and telling other parts that an order was placed."
solution: |
  public API: REST (easy for everyone to use)
  orders -> payments: REST or gRPC, with timeout and idempotency key
  order placed: an event on a queue, so others do not slow ordering
---

## The layers

**TCP** delivers data reliably and in order. **UDP** is lighter and may drop data, which suits calls and games. **HTTP** is the language of the web.

## Styles

| Style | Idea | Good for |
|---|---|---|
| REST | Resources and HTTP methods | Public APIs |
| RPC / gRPC | Call a function on another machine | Internal services |
| GraphQL | The client chooses the fields | Varied screens over much data |
| Events | Announce that something happened | Loose coupling |

## Synchronous or not

A direct call waits for an answer, so the caller fails when the other side does. A message or event does not wait, but the result arrives later.

## Change without breaking

Add new fields; do not rename or remove fields that others use. Version the API when you must break it.

## Key takeaways

- Choose by who calls and what they need.
- Set timeouts.
- Old clients will keep calling.
