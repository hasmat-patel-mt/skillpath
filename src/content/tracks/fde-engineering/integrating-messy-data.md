---
title: "Integrating with messy data"
description: "Expect missing fields, odd formats and surprises."
order: 5
minutes: 15
level: "Intermediate"
quiz:
  - question: "A row fails validation during an import. What should happen?"
    options: ["Set it aside with the reason, and report it", "Skip it quietly and carry on with the rest", "Fill the gaps with likely looking values"]
    answer: 0
    explain: "Silent loss and invented values both destroy trust."
  - question: "What makes an import safe to run again?"
    options: ["Matching on an ID, so records are updated", "Running it at night when it is quieter", "Deleting the whole table before each run"]
    answer: 0
    explain: "A job that can be repeated without duplicates can be retried after any failure."
  - question: "Why profile the data before designing?"
    options: ["The documentation may not match reality", "Profiling makes the database run faster", "It removes the need to talk to the users"]
    answer: 0
    explain: "Counting blanks and odd values takes minutes and prevents bad assumptions."
task: "Write a function that reads a date that may arrive as 2026-03-05, 05/03/2026 or blank. Decide what to do with anything else, and say which assumption you had to make."
solution: |
  function parseDate(raw: string): string | null {
    const s = raw.trim();
    if (s === '') return null;
    if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
    const m = s.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    if (m) return `${m[3]}-${m[2]}-${m[1]}`; // assumes day first: confirm!
    throw new Error(`Unknown date format: ${raw}`);
  }
---

Integration is where estimates go to die. The field called `status` has eleven values, three of which nobody can explain.

## Look before you build

```ts
const counts = new Map<string, number>();
for (const row of rows) counts.set(row.status, (counts.get(row.status) ?? 0) + 1);
console.table([...counts].sort((a, b) => b[1] - a[1]));
```

Take the odd values to the people who enter them.

## Validate at the edge

```ts
import { z } from 'zod';

const Order = z.object({
  id: z.string().min(1),
  quantity: z.coerce.number().int().positive(),
  placedAt: z.coerce.date(),
});

const good = [], rejected = [];
for (const row of rows) {
  const result = Order.safeParse(row);
  if (result.success) good.push(result.data);
  else rejected.push({ row, why: result.error.issues });
}
```

Show the rejected count to the customer. It is often the first time they have seen the problem.

## Make jobs repeatable

Jobs fail halfway. Match on a stable ID, so running again updates instead of duplicating, and record what ran and how many rows went each way.

## Worked example

Try the checks on rows with real faults. It needs `npm install zod`. Save as `messy.mjs`:

```js
import { z } from 'zod';

const rows = [
  { id: 'O-1', quantity: '3', placedAt: '2026-11-02', status: 'shipped' },
  { id: 'O-2', quantity: '', placedAt: '2026-11-03', status: 'Shipped ' },
  { id: 'O-3', quantity: '2', placedAt: null, status: 'HOLD?' },
  { id: '', quantity: 'two', placedAt: '2026-11-05', status: 'shipped' },
];

const counts = new Map();
for (const row of rows) counts.set(row.status, (counts.get(row.status) ?? 0) + 1);
console.log(JSON.stringify([...counts]));

const Loose = z.object({ id: z.string().min(1), quantity: z.coerce.number().int().positive(), placedAt: z.coerce.date() });
const Strict = Loose.extend({ placedAt: z.iso.date() });

for (const [name, schema] of [['loose ', Loose], ['strict', Strict]]) {
  const bad = rows.flatMap((row, i) => {
    const result = schema.safeParse(row);
    return result.success ? [] : [`row ${i + 1} (${result.error.issues.map((issue) => issue.path.join('.')).join(', ')})`];
  });
  console.log(name, 'rejects:', bad.join('; '));
}
console.log('coerce turns null into', z.coerce.date().parse(null).toISOString());
```

```text
[["shipped",2],["Shipped ",1],["HOLD?",1]]
loose  rejects: row 2 (quantity); row 4 (id, quantity)
strict rejects: row 2 (quantity); row 3 (placedAt); row 4 (id, quantity)
coerce turns null into 1970-01-01T00:00:00.000Z
```

Look at the last line. `z.coerce.date()`, used in the code above, accepts `null` and calls it 1 January 1970. For a date that must be there, check the text itself, as `Strict` does.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Silently dropping bad rows | Count them and show the customer. |
| Turning empty values into zero or 1970 | Reject them. |
| Fixing “Shipped ” by hand once | Write the rule into the job. |

## Key takeaways

- Measure the data before trusting its description.
- Never drop or invent records silently.
- Every job must be safe to run twice.
