---
title: "Availability and consistency"
description: "Choose what users see when the network misbehaves."
order: 3
minutes: 12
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

## Key takeaways

- Copies need time to agree.
- Decide feature by feature.
- Explain the choice in user terms.
