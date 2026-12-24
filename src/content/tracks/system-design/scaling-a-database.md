---
title: "Scaling a database"
description: "Try the cheap steps before splitting your data."
order: 8
minutes: 13
level: "Advanced"
quiz:
  - question: "What should you try first for a slow query?"
    options: ["Read the query plan and add an index", "Split the table across many servers", "Move to a different database type"]
    answer: 0
    explain: "Most slow queries are fixed close to home."
  - question: "What do read replicas help with?"
    options: ["Many reads", "Many writes", "Larger rows"]
    answer: 0
    explain: "All writes still go to the primary."
  - question: "What makes a good shard key?"
    options: ["It spreads load and matches queries", "It is the same for most of the rows", "It changes value very often"]
    answer: 0
    explain: "A poor key makes one shard do all the work."
task: "Use shardFor to place 1,000 user IDs on 4 shards and count each. Then use 5 shards and count how many users moved."
solution: |
  With "hash mod N", going from 4 to 5 shards moves most keys.
  Consistent hashing or a lookup table moves far fewer.
---

Do these in order. Stop when the problem is gone.

1. **Tune the query.** Use `EXPLAIN`, add the right index, select only needed columns.
2. **Get a bigger machine.**
3. **Cache** what is read often.
4. **Add read replicas.** Remember they can lag.
5. **Federate:** separate databases for separate areas, such as users and orders.
6. **Shard:** split one table's rows across machines.

## Denormalise

Store a copy of a value to avoid a slow join, such as `order_count` on the customer. Reads get faster, and you must keep the copy right.

## Sharding

```ts
export function shardFor(key: string, shards: number) {
  let hash = 2166136261;
  for (const char of key) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619) >>> 0;
  return hash % shards;
}
```

The same key always lands on the same shard. The costs are real: queries across shards, moving data when you add one, and no simple transaction between them.

## Key takeaways

- Indexes first, sharding last.
- Replicas scale reads, sharding scales writes.
- Choose the shard key with care: it is hard to change.
