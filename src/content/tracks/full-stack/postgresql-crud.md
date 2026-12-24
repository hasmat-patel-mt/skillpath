---
title: "Checkpoint 6: data in PostgreSQL"
description: "Create, read, update and delete data that survives restarts."
order: 7
minutes: 15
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

## Key takeaways

- Let the database enforce the rules.
- Always use parameters.
- Filter by owner in the query itself.
