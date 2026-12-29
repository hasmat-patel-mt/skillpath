---
title: "Their data, their systems, their rules"
description: "Working safely where you are a guest."
order: 4
minutes: 13
level: "Intermediate"
quiz:
  - question: "What access should you ask for?"
    options: ["The least that lets you do the job", "Administrator rights, to avoid delays", "A shared login your whole team knows"]
    answer: 0
    explain: "Narrow, named access limits harm and keeps a clear record."
  - question: "A real customer record would help you debug. What do you do?"
    options: ["Follow their data rules, or use a masked copy", "Copy it to your laptop for the afternoon", "Paste it into any online tool that helps"]
    answer: 0
    explain: "Their data stays where their rules say it can be."
  - question: "Why start access requests in the first week?"
    options: ["Approvals often take longer than the build", "Unused logins are cheaper to set up early", "Security teams only work at the month start"]
    answer: 0
    explain: "Waiting for access is one of the most common delays."
task: "Make an access request for your first slice: what you need, at what level, why, for how long and how it will be removed."
solution: |
  System: order database (test copy)
  Level: read only, orders and products tables
  Why: match incoming orders to product codes
  Who: one named account, mine
  Until: 31 March, then disabled by their IT
---

In a customer's environment you do not choose the tools, the network or the rules. Plan around them.

## Ask early, ask precisely

- Which system, which data, read or write, for how long.
- A test environment with realistic data.
- Who approves it, and how long that usually takes.

## Handle data carefully

- Know which data is personal, confidential or regulated, **before** you touch it.
- Keep it where their policy says. Do not move it to your machine for convenience.
- Check which outside services may receive it, including model APIs, and in which region.
- Never put real records in your code, tests or chat messages.

## Secrets

```bash
# .env is listed in .gitignore and never committed
ORDERS_DB_URL=postgres://readonly_fde@test-db/orders
```

In production, use their secret store. Remove your own access when the work ends.

## When the answer is no

A blocked request is information. Ask what risk it protects against and propose another route: a nightly export, a masked copy, or running inside their network. Do not work around a control.

## Worked example

Make a copy that is safer to practise with. Save as `mask.mjs`:

```js
import { createHmac } from 'node:crypto';

const key = process.env.MASK_KEY ?? 'practice-only';
const code = (value) => createHmac('sha256', key).update(value.toLowerCase()).digest('hex').slice(0, 8);

const rows = [
  { name: 'Asha Patel', email: 'asha@example.com', amount: 120, note: 'Call Asha on Monday' },
  { name: 'Ravi Shah', email: 'ravi@example.com', amount: 80, note: '' },
  { name: 'Asha Patel', email: 'Asha@example.com', amount: 45, note: '' },
];

// name the fields you keep, so a new personal field is never copied by accident
for (const { email, amount } of rows) console.log(JSON.stringify({ customer: code(email), amount }));
```

```text
{"customer":"e1f568bd","amount":120}
{"customer":"9ba34b48","amount":80}
{"customer":"e1f568bd","amount":45}
```

The same person gets the same code, so you can still count and join. This is not anonymous: treat it as personal data, keep `MASK_KEY` secret and run it inside their environment.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Removing only the names | Keep a short list of allowed fields. |
| Copying real data to your laptop | Keep it where their policy says. |
| Free-text notes left in | They often hold names. |

## Key takeaways

- Least access, named accounts, end date.
- Their data rules come with you everywhere.
- Never go around a security control.
