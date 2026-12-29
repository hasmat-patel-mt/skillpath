---
title: "Testing React apps"
description: "Test what the user does, not how the code is written."
order: 13
minutes: 16
level: "Intermediate"
quiz:
  - question: "How should a test find a button?"
    options: ["By its role and visible name", "By its position in the file", "By a class used for styling"]
    answer: 0
    explain: "Tests that match what users see survive code changes."
  - question: "What is Playwright mainly used for?"
    options: ["Testing whole journeys in a real browser", "Checking the spelling in components", "Building the app for production"]
    answer: 0
    explain: "It drives a browser the way a person would."
  - question: "What makes a test worth keeping?"
    options: ["It fails when the behaviour breaks", "It passes whatever the code does", "It checks the names of variables"]
    answer: 0
    explain: "Break the code once to see that the test notices."
task: "Write a test for the quantity picker: it starts at 1, goes up when you press More and will not go below 1."
solution: |
  render(<Quantity />);
  expect(screen.getByRole('button', { name: 'Less' })).toBeDisabled();
  await userEvent.click(screen.getByRole('button', { name: 'More' }));
  expect(screen.getByRole('status')).toHaveTextContent('2');
---

Tests let you change code without fear. This matters even more when a tool wrote part of it.

## Set up

```bash
npm install --save-dev vitest jsdom @testing-library/react @testing-library/dom @testing-library/user-event @testing-library/jest-dom
```

In the Vite config, set the test environment to `jsdom`.

## A component test

```tsx
import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, test } from 'vitest';
import App from './App';

afterEach(cleanup);

test('counts likes', async () => {
  render(<App />);
  await userEvent.click(screen.getByRole('button', { name: 'Likes: 0' }));
  expect(screen.getByRole('button')).toHaveTextContent('Likes: 1');
});
```

This tests the `App` from lesson 1. Run it with `npx vitest`.

## What to test

| Kind | Use it for | Tool |
|---|---|---|
| Unit | Reducers and helper functions | Vitest or Jest |
| Component | What a user sees and does | Testing Library |
| End to end | The few journeys that must work | Playwright or Cypress |

Test the sign-in, the payment and the other things that would hurt if they broke. Include error states.

## Worked example

A reducer is plain code, so Node can test it with nothing to install. With `reducer.ts` from the context lesson, save as `reducer.test.mjs` beside it and adjust the import:

```js
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { reducer } from './reducer.ts';

const one = [{ id: 1, company: 'Acme', status: 'applied' }];

test('adds with a new id', () => {
  assert.equal(reducer(one, { type: 'added', company: 'Globex' })[1].id, 2);
});

test('moves one to interview without changing the old list', () => {
  const next = reducer(one, { type: 'moved', id: 1 });
  assert.equal(next[0].status, 'interview');
  assert.equal(one[0].status, 'applied');
});

test('removes by id', () => {
  assert.deepEqual(reducer(one, { type: 'removed', id: 1 }), []);
});
```

Run `node --test`. It reports three passing tests. Then use Testing Library for what people see and click.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Testing state variable names | Test what appears and what happens. |
| A test that never failed | Break the code once and watch it fail. |
| One giant test | One behaviour each. |

## Key takeaways

- Test behaviour, not internals.
- Find elements by role and name.
- A test you have never seen fail proves little.
