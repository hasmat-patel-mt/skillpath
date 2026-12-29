---
title: "Data and APIs"
description: "Store information properly and share it over HTTP."
order: 7
minutes: 14
level: "Intermediate"
quiz:
  - question: "Why use query parameters instead of joining strings into SQL?"
    options: ["User input cannot change the command", "The query is shorter to type out", "The database then needs no index"]
    answer: 0
    explain: "This is the standard defence against SQL injection."
  - question: "Which status code fits a request for something that does not exist?"
    options: ["404", "200", "500"]
    answer: 0
    explain: "200 means success and 500 means the server failed."
  - question: "What does an index trade?"
    options: ["Faster reads for slower writes and space", "Smaller tables for slower reading", "Stronger security for more typing"]
    answer: 0
    explain: "The index is extra data that must be kept up to date."
task: "Design two tables for a library: books and loans. Say which column links them and which query would list overdue books."
solution: |
  books(id, title, author)
  loans(id, book_id -> books.id, borrower, due_on, returned_on)

  SELECT books.title, loans.borrower, loans.due_on
  FROM loans JOIN books ON books.id = loans.book_id
  WHERE loans.returned_on IS NULL AND loans.due_on < CURRENT_DATE;
---

## Tables

A relational database keeps data in tables linked by IDs. Store each fact once: the customer's name lives in `customers`, and `orders` points to it.

```sql
SELECT orders.id, customers.name
FROM orders
JOIN customers ON customers.id = orders.customer_id
WHERE orders.placed_on >= '2026-01-01';
```

## Never build SQL from strings

```ts
// Unsafe: input can rewrite the query
db.query(`SELECT * FROM users WHERE email = '${email}'`);

// Safe: the value travels separately
db.query('SELECT * FROM users WHERE email = $1', [email]);
```

## HTTP APIs

| Method | Use |
|---|---|
| `GET` | Read |
| `POST` | Create |
| `PUT` / `PATCH` | Replace / change |
| `DELETE` | Remove |

Answer with honest status codes: 2xx worked, 4xx the request was wrong, 5xx the server failed. Check every input, and check that this user is **allowed** to do this.

## Worked example

The join, runnable with the SQLite built into Node. Save as `orders.mjs`:

```js
import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync(':memory:');
db.exec(`
  CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT);
  CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER REFERENCES customers(id), placed_on TEXT);
  INSERT INTO customers VALUES (1, 'Asha'), (2, 'Ravi');
  INSERT INTO orders VALUES (10, 1, '2025-12-30'), (11, 2, '2026-01-05'), (12, 1, '2026-02-01');
`);

const rows = db.prepare(`
  SELECT orders.id, customers.name
  FROM orders JOIN customers ON customers.id = orders.customer_id
  WHERE orders.placed_on >= ?
  ORDER BY orders.id
`).all('2026-01-01');

for (const row of rows) console.log(row.id, row.name);
```

```text
11 Ravi
12 Asha
```

Order 10 is from 2025, so the date condition leaves it out.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Joining without the `ON` condition | Every row pairs with every row. |
| A query inside a loop | Join once. |
| 200 with an error message | Send the right status. |

## Key takeaways

- One fact, one place.
- Parameterise every query.
- Validate input and permissions on the server.
