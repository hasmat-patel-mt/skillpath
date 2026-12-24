---
title: "Replication and failover"
description: "Keep working when a machine or a region stops."
order: 4
minutes: 11
level: "Intermediate"
quiz:
  - question: "About how much downtime a year does 99.9% allow?"
    options: ["Nearly nine hours", "Nearly nine days", "Nearly nine seconds"]
    answer: 0
    explain: "0.1% of a year is about 8.8 hours."
  - question: "Two parts in a row each work 99.9% of the time. What is the total?"
    options: ["About 99.8%", "About 99.99%", "Exactly 99.9%"]
    answer: 0
    explain: "Multiply them when both are needed."
  - question: "What happens in active-passive failover?"
    options: ["A standby takes over on failure", "All copies serve traffic at once", "Traffic stops until a person acts"]
    answer: 0
    explain: "In active-active, every copy already serves traffic."
task: "Work out the availability of a web server, then a database (each 99.9%) in a row, then with two web servers side by side."
solution: |
  in a row:        0.999 x 0.999                    = 99.80%
  two web servers: 1 - (0.001 x 0.001)              = 99.9999%
  then database:   0.999999 x 0.999                 = 99.90%
  The single database is now the weak part.
---

Anything can fail. Plan for a second one.

## Counting the nines

| Availability | Downtime a year |
|---|---|
| 99% | 3.7 days |
| 99.9% | 8.8 hours |
| 99.99% | 53 minutes |

## In a row, or side by side

```ts
export const inSeries = (...parts: number[]) => parts.reduce((total, a) => total * a, 1);
export const inParallel = (...parts: number[]) => 1 - parts.reduce((fail, a) => fail * (1 - a), 1);
```

Parts you all need make things worse. Spare copies make them better, if they do not fail for the same reason.

## Replication

| Setup | Writes go to | Note |
|---|---|---|
| Primary and replicas | The primary | Replicas serve reads and can lag |
| Several primaries | Any primary | Conflicting writes must be resolved |

You may also see these called master and slave, or leader and follower.

## Failover

A health check notices the failure and traffic moves. Test it on purpose. A standby that has never taken over may not work, and backups are still needed: a copy repeats your mistakes too.

## Key takeaways

- Find single points of failure.
- Spares must fail independently.
- Replication is not a backup.
