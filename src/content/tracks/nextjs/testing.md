---
title: "Testing"
description: "Check components and real journeys."
order: 17
minutes: 16
level: "Intermediate"
quiz:
  - question: "What should test an async Server Component?"
    options: ["An end to end test","A spelling checker","Only the type checker"]
    answer: 0
    explain: "Vitest does not yet support them."
  - question: "Which tool drives a real browser?"
    options: ["Playwright","Prettier","Turbopack"]
    answer: 0
    explain: "Cypress is another."
  - question: "What is the first thing worth testing?"
    options: ["The journey users depend on","The names of CSS classes","The order of the imports"]
    answer: 0
    explain: "Protect what would hurt if it broke."
task: "Write a component test for the like button and an end to end test for adding a job."
solution: |
  await page.goto('/jobs'); await page.getByLabel('Company').fill('Acme'); await page.getByRole('button', { name: 'Add' }).click();
---

| Level | Tool |
|---|---|
| Unit and component | Vitest or Jest with Testing Library |
| End to end | Playwright or Cypress |

```bash
npx create-next-app@latest --example with-vitest with-vitest-app
```

```ts
import { expect, test } from '@playwright/test';

test('adds a job', async ({ page }) => {
  await page.goto('http://localhost:3000/sign-in');
  await page.getByLabel('Name').fill('maya');
  await page.getByRole('button', { name: 'Sign in' }).click();

  await page.getByLabel('Company').fill('Acme');
  await page.getByLabel('Role').fill('Developer');
  await page.getByRole('button', { name: 'Add' }).click();
  await expect(page.getByRole('link', { name: 'Acme' }).first()).toBeVisible();
});
```

Test against a production build, which behaves differently from development.

## Worked example

Node.js can test plain code with nothing to install:

`lib/validate.test.mjs`:

```ts
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseJob } from './validate.ts';

test('trims what was typed', () => {
  assert.deepEqual(parseJob({ company: '  Acme ', role: 'Developer' }), { company: 'Acme', role: 'Developer' });
});

test('refuses a company that is only spaces', () => {
  assert.deepEqual(parseJob({ company: '   ', role: 'Developer' }), { error: 'Enter the company name.' });
});

test('refuses a very long role', () => {
  assert.match(parseJob({ company: 'Acme', role: 'x'.repeat(81) }).error, /80 characters/);
});
```

Run `node --test`:

```text
✔ trims what was typed
✔ refuses a company that is only spaces
✔ refuses a very long role
ℹ tests 3
ℹ pass 3
ℹ fail 0
```

The journey above, run with Playwright, then covers the pages and actions.

## Common mistakes

| What you see | Why, and the fix |
|---|---|
| `node --test` finds no tests | The file name must end in `.test.mjs`, `.test.js` or `.test.ts`. |
| A test passes in development and fails live | Run it against `npm run build` and `npm run start`. |

## Key takeaways

- Component tests for client parts.
- End to end for server rendering.
- Run them before release.
