---
title: "Errors"
description: "Show something useful when things fail."
order: 7
minutes: 11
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

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  return (
    <div role="alert">
      <h2>Something went wrong.</h2>
      <button onClick={() => retry()}>Try again</button>
    </div>
  );
}
```

Save it as `error.tsx` in the folder it should protect. `global-error.tsx` covers the root layout and needs its own `html` and `body`. `not-found.tsx` handles missing things.

Do not show internal details to users. Log them on the server.

## Key takeaways

- Return expected errors.
- Boundaries for the unexpected.
- Offer a way forward.
