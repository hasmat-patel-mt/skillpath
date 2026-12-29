---
title: "Shipping and running it"
description: "Release safely, notice problems and learn from them."
order: 11
minutes: 14
level: "Intermediate"
quiz:
  - question: "Why release small changes often?"
    options: ["A fault is easier to find and undo", "Users prefer a new version daily", "Small changes need no tests at all"]
    answer: 0
    explain: "If something breaks, there are few suspects."
  - question: "What does continuous integration do?"
    options: ["Builds and tests every pushed change", "Writes the missing tests for you", "Releases without any checks first"]
    answer: 0
    explain: "Problems show up minutes after they are introduced."
  - question: "What is the aim of an incident review?"
    options: ["Fix what let the failure happen", "Find the person who caused it", "Prove that the system is fine"]
    answer: 0
    explain: "Blame makes people hide things. Fix the conditions."
task: "Add a workflow to a project of yours that installs dependencies and runs the tests on every push."
solution: |
  # .github/workflows/test.yml
  name: test
  on: [push, pull_request]
  jobs:
    test:
      runs-on: ubuntu-latest
      steps:
        - uses: actions/checkout@v7
        - uses: actions/setup-node@v7
          with: { node-version: 24 }
        - run: npm ci
        - run: npm test
---

Code is only useful once it is running for someone.

## The pipeline

1. Push.
2. Build and test automatically.
3. Review and merge.
4. Deploy to a test environment.
5. Release, and watch.

Be able to go back: keep the previous version ready, and make database changes in steps that both versions can live with.

## Know when it is broken

| Signal | Tells you |
|---|---|
| Logs | What happened |
| Metrics | How much and how fast |
| Alerts | That someone should act now |

Alert on what users feel, such as errors and slow pages. An alert nobody acts on teaches people to ignore alerts.

## After a failure

Restore service first. Then write down what happened, why it was possible and what will change.

## Worked example

A check to run straight after a release. Save as `smoke.mjs`:

```js
// Run straight after a release: node smoke.mjs https://your-site.example
const base = process.argv[2] ?? 'http://localhost:3000';
let failed = 0;

for (const [path, expected] of [['/health', 200], ['/no-such-page', 404]]) {
  const response = await fetch(base + path, { signal: AbortSignal.timeout(5000) }).catch(() => null);
  const status = response?.status ?? 'no answer';
  const ok = status === expected;
  if (!ok) failed++;
  console.log(ok ? 'ok  ' : 'FAIL', path, status);
}

process.exitCode = failed ? 1 : 0; // a failing exit code stops the pipeline
```

Run `node smoke.mjs https://your-site.example`. It needs a `/health` address that answers 200.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Releasing and walking away | Check, and watch for a while. |
| A database change the old version cannot read | Change in two steps. |
| No tested way back | Practise it. |

## Key takeaways

- Automate the checks.
- Keep a way back.
- Review failures without blame.
