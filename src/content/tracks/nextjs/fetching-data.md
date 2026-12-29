---
title: "Fetching data"
description: "Read data on the server, in parallel where you can."
order: 8
minutes: 19
level: "Intermediate"
quiz:
  - question: "Is fetch cached by default in current Next.js?"
    options: ["No","Yes, for one year","Yes, until a rebuild"]
    answer: 0
    explain: "Ask for caching when you want it."
  - question: "How do you start two independent requests together?"
    options: ["Promise.all","Await one, then the other","Put them in two files"]
    answer: 0
    explain: "Waiting in turn adds the times together."
  - question: "Why filter by user on the server?"
    options: ["The browser cannot be trusted","It makes the fonts load faster","It removes the need for sign in"]
    answer: 0
    explain: "Only server checks protect data."
task: "Load a course and its lessons together and compare the time with loading them in turn."
solution: |
  const [course, lessons] = await Promise.all([getCourse(), getLessons()]);
---

A Server Component can simply await.

```tsx
import { Suspense } from 'react';

async function getJson(url: string) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return response.json();
}

async function Posts() {
  const [user, posts] = await Promise.all([
    getJson('https://jsonplaceholder.typicode.com/users/1'),
    getJson('https://jsonplaceholder.typicode.com/users/1/posts'),
  ]);
  return <h1>{user.name}: {posts.length} posts</h1>;
}

export default function Page() {
  return (
    <Suspense fallback={<p role="status">Loading...</p>}>
      <Posts />
    </Suspense>
  );
}
```

The `<Suspense>` matters: this `fetch` is not cached, and without it the build stops.

You can also query a database directly. `React.cache` shares the result within one request, and calling such a function early preloads it.

In client components, use a library such as SWR or TanStack Query, or pass a promise down and read it with `use`.

## In turn or together

Save this as `parallel.mjs` and run `node parallel.mjs`:

```js
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const getCourse = () => wait(500);
const getLessons = () => wait(500);

console.time('one after another');
await getCourse();
await getLessons();
console.timeEnd('one after another');

console.time('together');
await Promise.all([getCourse(), getLessons()]);
console.timeEnd('together');
```

On our machine:

```text
one after another: 1.015s
together: 510.13ms
```

## Worked example

Swap the example data for a real database. SQLite is built into Node.js. Replace `lib/jobs.ts`:

`lib/jobs.ts`:

```ts
import 'server-only';
import { DatabaseSync } from 'node:sqlite';

export const STATUSES = ['applied', 'interview', 'offer'] as const;
export type Status = (typeof STATUSES)[number];
export type Job = { id: number; company: string; role: string; status: Status };

// SQLite is built into Node.js, so there is nothing to install.
let db: DatabaseSync | undefined;

function open() {
  if (db) return db;
  db = new DatabaseSync(process.env.DATABASE_FILE ?? 'tracker.db', { timeout: 5000 });
  db.exec(`CREATE TABLE IF NOT EXISTS jobs (
    id INTEGER PRIMARY KEY,
    owner TEXT NOT NULL,
    company TEXT NOT NULL,
    role TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'applied'
  )`);
  // Two example rows, so there is something to see.
  db.exec(`INSERT INTO jobs (owner, company, role, status)
    SELECT * FROM (VALUES ('demo', 'Acme', 'Front-end developer', 'applied'), ('demo', 'Globex', 'Next.js developer', 'interview'))
    WHERE NOT EXISTS (SELECT 1 FROM jobs)`);
  return db;
}

// Every query names the owner, so nobody can read or change another person's rows.
// A SQLite row is not a plain object, so copy it before it goes to a component.
export async function listJobs(owner: string, status?: string) {
  const rows = open()
    .prepare('SELECT id, company, role, status FROM jobs WHERE owner = ? AND (? IS NULL OR status = ?) ORDER BY id')
    .all(owner, status ?? null, status ?? null);
  return rows.map((row) => ({ ...row }) as Job);
}

export async function getJob(owner: string, id: number) {
  const row = open().prepare('SELECT id, company, role, status FROM jobs WHERE owner = ? AND id = ?').get(owner, id);
  return row ? ({ ...row } as Job) : undefined;
}

export async function countAll() {
  return Number(open().prepare('SELECT COUNT(*) AS total FROM jobs').get()?.total);
}

export async function addJob(owner: string, company: string, role: string) {
  open().prepare('INSERT INTO jobs (owner, company, role) VALUES (?, ?, ?)').run(owner, company, role);
}

export async function setStatus(owner: string, id: number, status: Status) {
  open().prepare('UPDATE jobs SET status = ? WHERE owner = ? AND id = ?').run(status, owner, id);
}

export async function removeJob(owner: string, id: number) {
  open().prepare('DELETE FROM jobs WHERE owner = ? AND id = ?').run(owner, id);
}
```

The function names stay the same, so the pages do not change. Add `tracker.db*` to `.gitignore`. Node may warn that SQLite is experimental.

## Common mistakes

| What you see | Why, and the fix |
|---|---|
| New rows never appear on a page | A database read with nothing from the request before it is done once, at build. Await `params` or `searchParams`, or `await connection()`, first. |
| An error that only plain objects can reach a client component | Copy the row first: `{ ...row }`. |

## Key takeaways

- Fetch where the data is needed.
- Parallel when independent.
- Return only the fields the page needs.
