---
title: "Choosing a database"
description: "Match the store to how the data is read and written."
order: 7
minutes: 16
level: "Intermediate"
quiz:
  - question: "Which store suits data with many relations and transactions?"
    options: ["A relational database", "A key-value store", "A content delivery network"]
    answer: 0
    explain: "SQL databases handle joins and all-or-nothing changes well."
  - question: "What is a key-value store good at?"
    options: ["Fast lookup by a known key", "Complex joins across tables", "Finding the shortest route"]
    answer: 0
    explain: "It is simple and quick, but you must know the key."
  - question: "What should drive the choice?"
    options: ["The queries you need to run", "Which name is heard most often", "How short the setup guide is"]
    answer: 0
    explain: "List the reads and writes first."
task: "List the five most common reads and writes of a chat app, and pick a store for them. Say what would be hard with your choice."
solution: |
  send message, load latest 50 in a room, list my rooms, unread count, search
  A relational database works well at small and medium size.
  Harder later: very high message volume and full text search.
---

There is no best database, only a fit.

## The families

| Kind | Shape | Examples | Good for |
|---|---|---|---|
| Relational | Tables and relations | PostgreSQL, MySQL | Most applications |
| Key-value | A value per key | Redis, DynamoDB | Sessions, caches, counters |
| Document | JSON-like documents | MongoDB | Records read as a whole |
| Wide column | Rows with many columns | Cassandra | Very high write volume |
| Graph | Nodes and links | Neo4j | Connections, recommendations |

## SQL or NoSQL

**SQL** gives a fixed structure, joins and transactions. **NoSQL** usually gives flexibility or easy spreading across machines, in exchange for fewer guarantees or queries. Many systems use both.

## Start here

Unless you know a reason not to, start with PostgreSQL. It handles JSON and text search too. Change when a measurement or a clear need says so.

## Worked example

A transaction with SQLite, which is built into Node.js. Save as `transfer.mjs`. Node may warn that SQLite is experimental.

```js
import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync(':memory:');
db.exec(`CREATE TABLE account (name TEXT PRIMARY KEY, balance INTEGER CHECK (balance >= 0));
  INSERT INTO account VALUES ('ana', 100), ('ben', 50);`);

const change = db.prepare('UPDATE account SET balance = balance + ? WHERE name = ?');

function transfer(from, to, amount) {
  db.exec('BEGIN');
  try {
    change.run(amount, to);
    change.run(-amount, from); // fails if the balance would go below zero
    db.exec('COMMIT');
    return 'done   ';
  } catch {
    db.exec('ROLLBACK'); // undoes the first change too
    return 'refused';
  }
}

const balances = () => db.prepare('SELECT name, balance FROM account ORDER BY name').all().map((row) => `${row.name} ${row.balance}`).join(', ');

console.log(transfer('ana', 'ben', 30), '->', balances());
console.log(transfer('ana', 'ben', 500), '->', balances());
```

You should see:

```text
done    -> ana 70, ben 80
refused -> ana 70, ben 80
```

The second transfer fails half way. Without the transaction, Ben would keep money that Ana never paid.

Write down the questions your application asks before choosing:

| Question | It needs |
|---|---|
| My last 20 orders | An index on customer and date |
| Move money between accounts | A transaction |
| Who owns this session cookie? | A fast lookup by key |

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Storing money as a decimal number in code | Store whole numbers of the smallest unit, such as cents. |
| Choosing by popularity | Choose by the questions and the guarantees you need. |
| Adding a second store early | Each one must be backed up, watched and kept in step. |

## Key takeaways

- Write down the queries first.
- Transactions protect related changes.
- Each extra store is extra work to run.
