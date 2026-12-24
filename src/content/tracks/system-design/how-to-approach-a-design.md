---
title: "How to approach a design"
description: "Start with needs and numbers, not with boxes."
order: 1
minutes: 12
level: "Intermediate"
quiz:
  - question: "What comes first in a design?"
    options: ["What it must do, and for how many", "Which database product to install", "How many services to split it into"]
    answer: 0
    explain: "Every later choice depends on the needs and the load."
  - question: "Why estimate load if the numbers are rough?"
    options: ["It shows which problems are real", "It makes the diagram look complete", "It fixes the final monthly price"]
    answer: 0
    explain: "Ten requests a second and ten thousand need different designs."
  - question: "What should every design choice come with?"
    options: ["What you give up by choosing it", "The newest version of the tool", "A promise that it will never change"]
    answer: 0
    explain: "There are no free choices, only trade-offs."
task: "Estimate requests per second and storage per year for an app with 100,000 daily users who each add two items of 2 KB."
solution: |
  writes a day = 100,000 x 2 = 200,000  -> about 2.3 a second
  storage a day = 200,000 x 2 KB = 400 MB
  storage a year = about 146 GB (before indexes and copies)
  One database server can handle this. Say so, and do not over-build.
---

**System design** is deciding how the parts of a system fit together so that it does its job under real load and real failures.

## Five steps

1. **Needs.** What must it do? What may it not do?
2. **Qualities.** How fast, how available, how safe?
3. **Numbers.** Users, requests, data.
4. **Simple design.** The fewest parts that work.
5. **Stress it.** What breaks first, and what then?

## Rough numbers

A day has 86,400 seconds. So 10 million requests a day is about **116 a second** on average. Peaks are often several times higher.

| Question | Example |
|---|---|
| Daily users | 1,000,000 |
| Requests each | 10 |
| Average per second | about 116 |
| Peak, say 4 times | about 460 |
| New data a day | 1 million writes × 1 KB = 1 GB |

## Keep it small

The best design is the simplest one that meets the needs. Adding parts adds things that can fail. Say what you would add later, and what would make you add it.

## Key takeaways

- Needs and numbers before boxes.
- Start simple.
- Name the trade-off.
