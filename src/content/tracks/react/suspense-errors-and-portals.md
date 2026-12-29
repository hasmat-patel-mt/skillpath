---
title: "Suspense, error boundaries and the server"
description: "Keep a screen useful while parts load or fail."
order: 14
minutes: 16
level: "Advanced"
quiz:
  - question: "What does Suspense show while its content is not ready?"
    options: ["The fallback you give it", "A blank page every time", "The last error message"]
    answer: 0
    explain: "Place boundaries around the parts that may wait."
  - question: "What does an error boundary protect against?"
    options: ["One broken part taking down the screen", "Users typing the wrong password", "Slow network requests from a phone"]
    answer: 0
    explain: "It catches errors thrown while rendering its children."
  - question: "Why use a portal for a popup?"
    options: ["To draw it outside a clipped parent", "To load it from a second website", "To stop it from ever being closed"]
    answer: 0
    explain: "It renders elsewhere in the page but stays part of your component tree."
task: "Split one screen with lazy and give it a Suspense fallback. Then make that part throw an error and catch it with a boundary."
solution: |
  const Report = lazy(() => import('./Report'));
  <ErrorBoundary>
    <Suspense fallback={<p role="status">Loading report...</p>}>
      <Report />
    </Suspense>
  </ErrorBoundary>
---

Real apps are slow in places and fail in places. These tools keep the rest working.

## Error boundary and Suspense

An error boundary is still written as a class. It is the one case where you need one. The `react-error-boundary` package saves you writing it.

```tsx
import { Component, lazy, Suspense, type ReactNode } from 'react';

class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <p role="alert">This part could not load.</p> : this.props.children;
  }
}

const Chart = lazy(async () => ({ default: () => <p>Chart goes here</p> }));

export default function Dashboard() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<p role="status">Loading chart...</p>}>
        <Chart />
      </Suspense>
    </ErrorBoundary>
  );
}
```

In a real app you would write `lazy(() => import('./Chart'))`, so its code loads only when needed. Error boundaries do not catch errors in event handlers, so handle those with `try`.

## Portals

`createPortal(<Toast />, document.body)` draws outside the parent's box, which helps with popups. For dialogs, try the HTML `dialog` element first.

## Server rendering

Frameworks such as Next.js can render on the server. **Server Components** run only there and send no JavaScript. **Client Components** handle state and events. **Server Actions** let a form call server code; treat each one as a public API and check the user every time.

## Worked example

A part that fails once, then loads when you try again, plus a message drawn outside the root:

`src/App.tsx`:

```tsx
import { Component, lazy, Suspense, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

class Boundary extends Component<{ children: ReactNode; onRetry: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <p role="alert">
        The chart failed. <button type="button" onClick={this.props.onRetry}>Try again</button>
      </p>
    );
  }
}

// fails the first time it loads, to show the retry
let tries = 0;
const load = () =>
  lazy(async () => {
    if (++tries === 1) throw new Error('network');
    return { default: () => <p>Chart: 3 applications this week</p> };
  });

export default function App() {
  const [{ attempt, Chart }, setChart] = useState(() => ({ attempt: 0, Chart: load() }));

  return (
    <>
      <Boundary key={attempt} onRetry={() => setChart({ attempt: attempt + 1, Chart: load() })}>
        <Suspense fallback={<p role="status">Loading chart…</p>}>
          <Chart />
        </Suspense>
      </Boundary>
      {createPortal(<div role="status">Saved</div>, document.body)}
    </>
  );
}
```

A new `key` makes a fresh boundary, and a new `lazy` call makes React try the load again.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Expecting a boundary to catch a click handler | Use `try` there. |
| A retry that reuses the failed `lazy` | React remembers the failure. Make a new one. |
| One boundary for the whole app | Put one around each risky part. |

## Key takeaways

- Put boundaries around parts that can fail or wait.
- Load heavy screens only when needed.
- Server code must check permissions.
