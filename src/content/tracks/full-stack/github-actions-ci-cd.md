---
title: "Checkpoint 10: CI and CD"
description: "Test every change automatically, then release it the same way."
order: 11
minutes: 12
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

## Key takeaways

- Test before merging.
- Give the workflow only the permissions it needs.
- A release you can repeat is a release you can trust.
