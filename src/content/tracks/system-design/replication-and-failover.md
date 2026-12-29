---
title: "Replication and failover"
description: "Keep working when a machine or a region stops."
order: 4
minutes: 16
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

## Worked example

Save the two functions above as `availability.ts`, and this beside it as `nines.mjs`. Run `node nines.mjs`:

```js
import { inParallel, inSeries } from './availability.ts';

const minutesInYear = 365 * 24 * 60;
function show(name, up) {
  const down = Math.round((1 - up) * minutesInYear);
  console.log(name.padEnd(24), (up * 100).toFixed(2) + '%', ' down', down, 'minutes a year');
}

const app = 0.99;
const database = 0.999;

show('one app, one database', inSeries(app, database));
show('two apps, one database', inSeries(inParallel(app, app), database));
show('two apps, two databases', inSeries(inParallel(app, app), inParallel(database, database)));
```

You should see:

```text
one app, one database    98.90%  down 5776 minutes a year
two apps, one database   99.89%  down 578 minutes a year
two apps, two databases  99.99%  down 53 minutes a year
```

Two app servers help a lot. After that the single database holds the whole system back, until it has a spare too. The figures assume that copies fail separately.

Failover moves the work to the spare:

```text
normal:    app --> primary ==copies==> replica
failure:   app --> primary (down)      replica
failover:  app --------------------->  replica, now the primary
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Two copies in one rack or region | Put spares where one fault cannot take both. |
| Never trying a failover | Practise it on purpose, at a quiet time. |
| Calling a replica a backup | Keep backups too, and test that they restore. |

## Key takeaways

- Find single points of failure.
- Spares must fail independently.
- Replication is not a backup.
