---
title: "Availability and consistency"
description: "Choose what users see when the network misbehaves."
order: 3
minutes: 16
level: "Intermediate"
quiz:
  - question: "What does the CAP theorem say about a network split?"
    options: ["Choose consistency or availability then", "Choose speed or cost at all times", "Both are always kept in full"]
    answer: 0
    explain: "While parts cannot talk, you either refuse some requests or risk old data."
  - question: "What is eventual consistency?"
    options: ["Copies agree after a while", "Copies agree before any reply", "Copies never agree at all"]
    answer: 0
    explain: "A read just after a write may still show the old value."
  - question: "Which needs strong consistency most?"
    options: ["A bank balance", "A count of page views", "A list of suggestions"]
    answer: 0
    explain: "Acting on an old balance can lose money."
task: "For five features of an app you use, say whether old data for a few seconds would matter, and why."
solution: |
  like count        fine     nobody is harmed
  seat booking      not fine two people could get one seat
  profile photo     fine     it updates soon
  password change   not fine the old one must stop working
  search results    fine     slightly stale is normal
---

Data is copied to more than one place so the system survives failures. Copies take time to agree.

## CAP, plainly

When the network splits, a distributed system has to choose:

- **Consistency (CP):** reply with the latest value or refuse.
- **Availability (AP):** always reply, even with an older value.

When the network is healthy, you still trade a little speed for consistency.

## Consistency levels

| Level | A read after a write | Example |
|---|---|---|
| Strong | Sees it | Payments, stock |
| Eventual | Sees it soon | Feeds, counters |
| Weak | May never see it | Live video, games |

## Choose per feature

One system can use different levels in different places. A shop may keep orders strongly consistent and product reviews eventually consistent.

A common trick is **read your own writes**: show a person their own change at once, even if others see it later.

## Worked example

Here are two copies of one value, where the second copy arrives 100 ms late. Save as `copies.mjs`:

```js
const primary = new Map([['price', 10]]);
const replica = new Map([['price', 10]]);
const wroteAt = new Map();

function write(user, key, value) {
  primary.set(key, value);
  wroteAt.set(user, Date.now());
  setTimeout(() => replica.set(key, value), 100); // the copy arrives later
}

// Read your own writes: for a short while, the writer reads from the primary.
function read(user, key) {
  const justWrote = Date.now() - (wroteAt.get(user) ?? 0) < 500;
  return (justWrote ? primary : replica).get(key);
}

write('owner', 'price', 12);
console.log('a visitor, at once:', read('visitor', 'price'));
console.log('the owner, at once:', read('owner', 'price'));

setTimeout(() => console.log('a visitor, later:  ', read('visitor', 'price')), 200);
```

You should see:

```text
a visitor, at once: 10
the owner, at once: 12
a visitor, later:   12
```

The visitor sees the old price for a moment. The owner, who changed it, never does: that is read your own writes.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| A saved change seems to vanish on reload | The read came from a copy that is behind. Read the writer’s own changes from the primary. |
| Showing old stock levels at checkout | Read money and stock with strong consistency. |
| Picking one level for the whole system | Choose for each feature. |

## Key takeaways

- Copies need time to agree.
- Decide feature by feature.
- Explain the choice in user terms.
