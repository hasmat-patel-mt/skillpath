---
title: Using a database
description: Read and write data from server code, starting with SQLite built into Node.
module: interactivity
order: 8
minutes: 10
level: Intermediate
quiz:
  - question: What happened to @astrojs/db in Astro 7?
    options:
      - It was removed
      - It became required
      - It moved into React
      - Nothing changed
    answer: 0
  - question: Why use ? placeholders in a query?
    options:
      - They let the database skip reading unused columns
      - They keep user input from being run as SQL
      - They sort the results before your code receives them
      - They convert every value to text before it is saved
    answer: 1
    explain: Never build SQL by joining strings that contain user input.
  - question: Where should database code run?
    options:
      - In a browser script, so results arrive more quickly
      - In server code, such as frontmatter and actions
      - In a client directive on the component that shows them
      - In the public folder
    answer: 1
---

Markdown is fine for content you write yourself. For data that visitors create, such as messages, orders or accounts, you need a **database**.

Astro has no database of its own. The old `@astrojs/db` integration was removed in Astro 7, so you use a database library directly in server code.

## SQLite with no packages

Node includes SQLite. It suits a site that runs on one Node server with a disk that persists.

```ts
// src/lib/db.ts
import { DatabaseSync } from 'node:sqlite';

export const db = new DatabaseSync('data.db');

db.exec(`
  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY,
    text TEXT NOT NULL
  )
`);
```

## Read and write in a page

```astro
---
import { db } from '../lib/db';
export const prerender = false;

if (Astro.request.method === 'POST') {
  const text = String((await Astro.request.formData()).get('text') ?? '').trim();
  if (text) db.prepare('INSERT INTO messages (text) VALUES (?)').run(text.slice(0, 200));
  return Astro.redirect(Astro.url.pathname, 303);
}

const messages = db.prepare('SELECT id, text FROM messages ORDER BY id DESC LIMIT 20').all();
---

<form method="POST">
  <input name="text" required maxlength="200" aria-label="Message" />
  <button>Send</button>
</form>

<ul>
  {messages.map((m) => <li>{String(m.text)}</li>)}
</ul>
```

The redirect stops a page refresh from sending the form twice. The `?` passes the text as data, never as SQL. In a larger site, move the write into an action.

## Hosted databases

Serverless hosts usually have no permanent disk. Use a hosted database such as Turso, Neon or Supabase, and keep its address and token in environment variables.

## A typed layer

**Drizzle** is a popular library that describes tables in TypeScript and checks your queries. It works with SQLite, Postgres and MySQL.

Reference: [Backend services](https://docs.astro.build/en/guides/backend/) in the Astro docs.

## Key takeaways

- Database code runs on the server only.
- `node:sqlite` needs no packages but needs a persistent disk.
- Always use placeholders for user input.
- Pick a hosted database for serverless hosting.
