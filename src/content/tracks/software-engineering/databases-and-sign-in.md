---
title: "A real database and sign-in"
description: "Store data that survives a restart and show each person only their own."
order: 8
minutes: 18
level: "Intermediate"
quiz:
  - question: "Why store a different random salt with each password?"
    options: ["Equal passwords then give different hashes", "The password can then be read back later", "Sign-in then needs no database lookup"]
    answer: 0
    explain: "Without a salt, one cracked hash reveals everyone who chose that password."
  - question: "What does HttpOnly on a session cookie do?"
    options: ["Stops page scripts from reading it", "Sends it over unencrypted connections", "Keeps it for as long as the browser lives"]
    answer: 0
    explain: "An injected script cannot steal what it cannot read."
  - question: "Where should the user ID for a task query come from?"
    options: ["The session the server looked up", "A hidden field sent by the form", "The address of the page requested"]
    answer: 0
    explain: "Anything the browser sends can be changed by the person sending it."
task: "Write deleteTask(userId, taskId) so that nobody can delete another person's task, and say what it returns when nothing was deleted."
solution: |
  export function deleteTask(userId: number, taskId: number): boolean {
    const result = db
      .prepare('DELETE FROM tasks WHERE id = ? AND user_id = ?')
      .run(taskId, userId);
    return result.changes > 0;
  }
  // false: answer 404, so the reply does not reveal that the task exists.
---

Your first server kept tasks in memory, so they vanished on restart. This lesson adds a database and accounts, the two things nearly every application needs.

Node includes SQLite, so there is nothing to install. It needs Node 22.13 or newer and may print an "experimental" warning. Most companies run a server database such as PostgreSQL; the ideas are the same, though PostgreSQL writes placeholders as `$1` rather than `?`.

## Tables, accounts and sessions

```ts
import { DatabaseSync } from 'node:sqlite';
import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

const db = new DatabaseSync('app.db');
db.exec(`
  CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY, email TEXT UNIQUE NOT NULL, salt BLOB NOT NULL, hash BLOB NOT NULL);
  CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, user_id INTEGER NOT NULL, expires INTEGER NOT NULL);
  CREATE TABLE IF NOT EXISTS tasks (id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL, title TEXT NOT NULL);
`);

// Deliberately slow to compute, so stolen hashes are costly to guess.
const cost = { N: 16384, r: 8, p: 5 };

export function register(email: string, password: string): void {
  const salt = randomBytes(16);
  db.prepare('INSERT INTO users (email, salt, hash) VALUES (?, ?, ?)').run(email, salt, scryptSync(password, salt, 64, cost));
}

export function signIn(email: string, password: string): string | null {
  const user = db.prepare('SELECT id, salt, hash FROM users WHERE email = ?').get(email);
  if (!user) return null;
  const hash = scryptSync(password, user.salt as Uint8Array, 64, cost);
  if (!timingSafeEqual(hash, user.hash as Uint8Array)) return null;

  const token = randomBytes(32).toString('hex');
  const oneDay = 24 * 60 * 60 * 1000;
  db.prepare('INSERT INTO sessions VALUES (?, ?, ?)').run(token, user.id, Date.now() + oneDay);
  return token;
}

export function userFor(token: string): number | null {
  const session = db.prepare('SELECT user_id FROM sessions WHERE token = ? AND expires > ?').get(token, Date.now());
  return session ? Number(session.user_id) : null;
}

export function addTask(userId: number, title: string): void {
  db.prepare('INSERT INTO tasks (user_id, title) VALUES (?, ?)').run(userId, title);
}

export function tasksFor(userId: number) {
  return db.prepare('SELECT id, title FROM tasks WHERE user_id = ?').all(userId);
}
```

## Keep the person signed in

After `signIn`, the server sends the token in a cookie, and reads it back on each request:

```ts
response.setHeader('Set-Cookie', `session=${token}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=86400`);
```

## Before real users

This shows how sign-in works, and you should be able to explain every line. For a product, use a well-tested sign-in library or service. It also handles limits on repeated attempts, password reset, two-step sign-in and signing out everywhere.

## Worked example

Prove the code above behaves. Save it as `accounts.ts`, and `privacy.test.mjs` from the testing lesson beside it:

```bash
node --test privacy.test.mjs
```

```text
✔ a wrong password gives no session
✔ a made-up token is nobody
✔ I cannot read your tasks
```

Delete `app.db` before running again, or registering the same email fails: the column is `UNIQUE`.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Storing the password | Store a salted, slow hash. |
| “No such email” and “wrong password” | Give one answer. |
| A task query without the user | Always filter by owner. |

## Key takeaways

- Passwords are stored as slow, salted hashes.
- The server decides who you are from the session.
- Every query for private data includes the owner.
