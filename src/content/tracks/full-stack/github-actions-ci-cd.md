---
title: "Checkpoint 10: CI and CD"
description: "Test every change automatically, then release it the same way."
order: 11
minutes: 16
level: "Intermediate"
quiz:
  - question: "What should happen when a test fails in CI?"
    options: ["The change is not merged or released", "The test is deleted to move forward", "The release happens with a warning"]
    answer: 0
    explain: "That is the point of running them first."
  - question: "Where do deployment keys belong?"
    options: ["In the repository's encrypted secrets", "In the workflow file as plain text", "In a comment on the pull request"]
    answer: 0
    explain: "Workflow files are visible to everyone who can read the code."
  - question: "Why use npm ci in a workflow?"
    options: ["It installs exactly the locked versions", "It upgrades every package each run", "It skips the packages to save time"]
    answer: 0
    explain: "Repeatable builds make failures easier to understand."
task: "Add the workflow, open a pull request with a failing test and watch it fail. Fix it and watch it pass."
solution: |
  import test from 'node:test';
  import assert from 'node:assert/strict';

  test('adds numbers', () => {
    assert.equal(1 + 1, 3); // fails on purpose, then change to 2
  });
---

**Continuous integration** checks every change. **Continuous delivery** releases it in a repeatable way.

## Check every pull request

Save this as `.github/workflows/ci.yml`:

```yaml
name: CI

on:
  pull_request:
  push:
    branches: [main]

permissions:
  contents: read

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: 24
          cache: npm
      - run: npm ci
      - run: npm test
      - run: npm run build --if-present
```

Use `node --test` as your `test` script to run Node's built-in test runner.

## Release

Add a second job that runs only on `main`, after the tests pass. It can copy the build to your server and restart the service. Start by doing those steps by hand, then write down exactly what you did.

Protect the `main` branch so nothing is merged while checks are failing.

## Worked example

The tests that the workflow runs. Save as `test/api.test.mjs`, next to your `server.ts`:

```js
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { after, before, test } from 'node:test';

const url = 'http://localhost:3999';
let server;

before(async () => {
  server = spawn(process.execPath, ['server.ts'], { env: { ...process.env, PORT: '3999' } });
  for (let i = 0; i < 50; i++) {
    try {
      await fetch(`${url}/health`);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
  }
  throw new Error('the server did not start');
});

after(() => server.kill());

const send = (method, path, body) => fetch(url + path, { method, body });

test('adds, changes and removes an application', async () => {
  const made = await send('POST', '/applications', '{"company":"Acme"}');
  assert.equal(made.status, 201);
  const { id } = await made.json();

  const changed = await send('PATCH', `/applications/${id}`, '{"status":"offer"}');
  assert.equal((await changed.json()).status, 'offer');

  assert.equal((await send('DELETE', `/applications/${id}`)).status, 204);
  assert.equal((await send('DELETE', `/applications/${id}`)).status, 404);
});

test('refuses bad input', async () => {
  for (const body of ['{}', 'nonsense', '{"company":"  "}']) {
    assert.equal((await send('POST', '/applications', body)).status, 400);
  }
});
```

Add `"test": "node --test"` to the scripts in `package.json`, then `npm test` prints:

```text
✔ adds, changes and removes an application
✔ refuses bad input
ℹ tests 2
ℹ pass 2
ℹ fail 0
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Tests that need your own computer | Start what they need inside the test. |
| Secrets written in the workflow file | Use the repository’s secrets. |
| Releasing when tests fail | Make the release job depend on the test job. |

## Key takeaways

- Test before merging.
- Give the workflow only the permissions it needs.
- A release you can repeat is a release you can trust.
