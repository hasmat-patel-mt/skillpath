---
title: "Errors"
description: "Show something useful when things fail."
order: 7
minutes: 15
level: "Intermediate"
quiz:
  - question: "What must an error.tsx file be?"
    options: ["A Client Component","A Server Component","A CSS module"]
    answer: 0
    explain: "Error boundaries run in the browser."
  - question: "How should an expected problem such as bad input be handled?"
    options: ["Return a message as a value","Throw and show a crash screen","Ignore it without telling anyone"]
    answer: 0
    explain: "Expected errors are part of normal flow."
  - question: "What does the retry function do?"
    options: ["Tries to render the part again","Restarts the hosting server","Reinstalls the dependencies"]
    answer: 0
    explain: "Useful for passing faults."
task: "Make a page throw on purpose, add error.tsx and recover from it."
solution: |
  Throw an Error in the page, show a short message and a button that calls retry.
---

Two kinds of error:

- **Expected**, such as a failed form check: return it and show it.
- **Unexpected**, a bug or outage: an error boundary catches it.

```tsx
'use client';

export default function JobsError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <div role="alert">
      <h2>Your jobs could not be loaded.</h2>
      <button onClick={() => retry()}>Try again</button>
    </div>
  );
}
```

Save it as `error.tsx` in the folder it should protect. `global-error.tsx` covers the root layout and needs its own `html` and `body`. `not-found.tsx` handles missing things.

Do not show internal details to users. Log them on the server.

## Worked example

Save the component above as `app/jobs/error.tsx`. To see it work, add this line in `JobList`, after `status` is read, and open `/jobs?status=broken`:

```tsx
if (status === 'broken') throw new Error('A made-up failure');
```

![The tracker header above a red message, Your jobs could not be loaded, and a Try again button](./images/jobs-error.png)

The header still works, because the boundary replaces only what is inside the folder. The words “A made-up failure” never reach the page.

## Common mistakes

| What you see | Why, and the fix |
|---|---|
| An error in a layout is not caught | `error.tsx` does not cover the layout in its own folder. Put it one folder up. |
| The error message is missing on the live site | That is on purpose. Read it in the server log. |

## Key takeaways

- Return expected errors.
- Boundaries for the unexpected.
- Offer a way forward.
