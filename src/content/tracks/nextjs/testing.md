---
title: "Testing"
description: "Check components and real journeys."
order: 17
minutes: 11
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
  await page.goto('http://localhost:3000/jobs');
  await page.getByLabel('Company').fill('Acme');
  await page.getByRole('button', { name: 'Add' }).click();
  await expect(page.getByText('Acme')).toBeVisible();
});
```

Test against a production build, which behaves differently from development.

## Key takeaways

- Component tests for client parts.
- End to end for server rendering.
- Run them before release.
