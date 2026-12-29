---
title: "Scaling a database"
description: "Try the cheap steps before splitting your data."
order: 8
minutes: 20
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

## Worked example

First, what an index does. Save as `query-plan.mjs`:

```js
import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync(':memory:');
db.exec('CREATE TABLE orders (id INTEGER PRIMARY KEY, customer INTEGER, total INTEGER)');
const insert = db.prepare('INSERT INTO orders (customer, total) VALUES (?, ?)');
db.exec('BEGIN');
for (let i = 0; i < 200_000; i++) insert.run(i % 5000, i % 90);
db.exec('COMMIT');

const sql = 'SELECT SUM(total) FROM orders WHERE customer = ?';

function measure(label) {
  const plan = db.prepare('EXPLAIN QUERY PLAN ' + sql).all(42)[0].detail;
  const query = db.prepare(sql);
  const start = performance.now();
  for (let customer = 0; customer < 100; customer++) query.get(customer);
  console.log(label, plan);
  console.log('           100 queries took', Math.round(performance.now() - start), 'ms');
}

measure('no index:  ');
db.exec('CREATE INDEX orders_customer ON orders (customer)');
measure('with index:');
```

On our machine (your times will differ):

```text
no index:   SCAN orders
           100 queries took 5103 ms
with index: SEARCH orders USING INDEX orders_customer (customer=?)
           100 queries took 5 ms
```

`SCAN` reads every row. `SEARCH ... USING INDEX` goes straight to the ones it needs.

Then sharding. Save `shardFor` above as `shard.ts`, and this as `shards.mjs`:

```js
import { shardFor } from './shard.ts';

const keys = Array.from({ length: 10_000 }, (_, i) => `user-${i}`);

const perShard = [0, 0, 0, 0];
for (const key of keys) perShard[shardFor(key, 4)]++;
console.log('keys on each of 4 shards:', perShard.join(', '));

const share = (moved) => Math.round((moved / keys.length) * 100) + '%';
const moved = keys.filter((key) => shardFor(key, 4) !== shardFor(key, 5));
console.log('a 5th shard moves', share(moved.length), 'of keys');

// Consistent hashing: each shard owns many points on a circle,
// and a key goes to the next point after its own position.
const position = (text) => shardFor(text, 2 ** 32);
function ring(shards) {
  const points = [];
  for (let s = 0; s < shards; s++) {
    for (let i = 0; i < 200; i++) points.push([position(`${i}:shard-${s}`), s]);
  }
  points.sort((a, b) => a[0] - b[0]);
  return (key) => (points.find(([point]) => point >= position(key)) ?? points[0])[1];
}
const four = ring(4);
const five = ring(5);
console.log('with consistent hashing', share(keys.filter((key) => four(key) !== five(key)).length));
```

You should see:

```text
keys on each of 4 shards: 2501, 2499, 2499, 2501
a 5th shard moves 80% of keys
with consistent hashing 21%
```

With plain `hash % shards`, a new shard moves most keys. Consistent hashing moves about one in five.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Sharding before trying an index | Read the query plan first. |
| An index on every column | Each one slows writing and takes space. |
| A shard key that sends most traffic to one shard | Pick a key with many values that are used evenly. |

## Key takeaways

- Indexes first, sharding last.
- Replicas scale reads, sharding scales writes.
- Choose the shard key with care: it is hard to change.
