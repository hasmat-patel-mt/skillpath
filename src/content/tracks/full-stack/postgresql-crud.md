---
title: "Checkpoint 6: data in PostgreSQL"
description: "Create, read, update and delete data that survives restarts."
order: 7
minutes: 20
level: "Intermediate"
quiz:
  - question: "Why pass values as $1 and $2 instead of joining strings?"
    options: ["Input cannot then change the query", "The query is then easier to sort", "The table then needs no columns"]
    answer: 0
    explain: "Parameters stop SQL injection."
  - question: "What does a foreign key protect?"
    options: ["A row cannot point to a missing row", "A column cannot hold any long text", "A table cannot be read by others"]
    answer: 0
    explain: "Each application must belong to a real user."
  - question: "What happens to UPDATE without a WHERE clause?"
    options: ["Every row is changed", "Only one row changes", "The database refuses"]
    answer: 0
    explain: "Always check the condition before running it."
task: "Write the query that changes the status of one application, allowing it only for the user who owns it."
solution: |
  UPDATE applications SET status = $1
  WHERE id = $2 AND user_id = $3
  RETURNING id, status;
  -- no row returned means: not found, or not yours
---

A database keeps your data safe when the server restarts and lets many requests use it at once.

## The tables

```sql
CREATE TABLE users (
  id serial PRIMARY KEY,
  email text NOT NULL UNIQUE,
  password_hash text NOT NULL
);

CREATE TABLE applications (
  id serial PRIMARY KEY,
  user_id int NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  company text NOT NULL,
  status text NOT NULL DEFAULT 'applied'
    CHECK (status IN ('applied', 'interview', 'offer', 'rejected')),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX ON applications (user_id);
```

## From Node

```bash
npm install pg
```

```ts
import { Pool } from 'pg';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

export async function listFor(userId: number) {
  const { rows } = await pool.query(
    'SELECT id, company, status FROM applications WHERE user_id = $1 ORDER BY created_at DESC',
    [userId],
  );
  return rows;
}
```

## Changes to the structure

Keep table changes in numbered migration files in Git, so every copy of the database can be built the same way. Back up before you change live data, and test that you can restore.

## Worked example

PostgreSQL needs a server. You can try three of its ideas first with the SQLite built into Node.js. Save as `ownership.mjs`:

```js
import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync(':memory:');
db.exec(`CREATE TABLE applications (id INTEGER PRIMARY KEY, user_id INTEGER, company TEXT,
  status TEXT CHECK (status IN ('applied', 'interview', 'offer', 'rejected')))`);
const add = db.prepare('INSERT INTO applications (user_id, company, status) VALUES (?, ?, ?)');
add.run(1, 'Acme', 'applied');
add.run(2, 'Globex', 'offer');

// 1. the database enforces the rules
try {
  add.run(1, 'Initech', 'maybe');
} catch {
  console.log('an unknown status is refused');
}

// 2. text glued into SQL can rewrite the question
const typed = "x' OR '1'='1";
const glued = db.prepare(`SELECT * FROM applications WHERE user_id = 1 AND company = '${typed}'`);
const safe = db.prepare('SELECT * FROM applications WHERE user_id = 1 AND company = ?');
console.log('glued into the text:', glued.all().length, 'rows');
console.log('passed as a value:  ', safe.all(typed).length, 'rows');

// 3. name the owner in the query itself
const change = db.prepare('UPDATE applications SET status = ? WHERE id = ? AND user_id = ?');
console.log('user 1 changing the row of user 2:', change.run('rejected', 2, 1).changes, 'rows changed');
```

```text
an unknown status is refused
glued into the text: 2 rows
passed as a value:   0 rows
user 1 changing the row of user 2: 0 rows changed
```

The glued query returned both users’ rows. In PostgreSQL the same rules apply, with `$1` for a value:

```ts
export async function setStatus(userId: number, id: number, status: string) {
  const { rowCount } = await pool.query(
    'UPDATE applications SET status = $1 WHERE id = $2 AND user_id = $3',
    [status, id, userId],
  );
  return rowCount === 1;   // false: not found, or not yours
}
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Building SQL from strings | Pass every value as a parameter. |
| Checking the owner in a separate step | Put `user_id` in the `WHERE` itself. |
| Changing tables by hand on the server | Write a migration and keep it in Git. |

## Key takeaways

- Let the database enforce the rules.
- Always use parameters.
- Filter by owner in the query itself.
