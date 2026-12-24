---
title: "Loading states and streaming"
description: "Show the page while slow parts arrive."
order: 6
minutes: 10
level: "Intermediate"
quiz:
  - question: "What does loading.tsx provide?"
    options: ["A fallback while the page waits","A list of files to preload","A second copy of the layout"]
    answer: 0
    explain: "It wraps the page in Suspense."
  - question: "Why use Suspense around one part?"
    options: ["The rest of the page shows at once","The part loads from a CDN","The part becomes a client file"]
    answer: 0
    explain: "Only the slow part waits."
  - question: "What makes a good fallback?"
    options: ["The same shape as the content","A blank white screen","A very long explanation"]
    answer: 0
    explain: "It reduces jumping."
task: "Make one slow component and give it its own skeleton."
solution: |
  await new Promise((r) => setTimeout(r, 2000)) inside the component, then wrap it in Suspense.
---

```tsx
export default function Loading() {
  return <p role="status">Loading jobs...</p>;
}
```

Save that as `loading.tsx` next to a page. For finer control, wrap only the slow part:

```tsx
import { Suspense } from 'react';

async function Stats() {
  await new Promise((resolve) => setTimeout(resolve, 1500));
  return <p>12 applications</p>;
}

export default function Dashboard() {
  return (
    <>
      <h1>Dashboard</h1>
      <Suspense fallback={<p role="status">Counting...</p>}>
        <Stats />
      </Suspense>
    </>
  );
}
```

The server sends the heading and fallback first, then streams the result into place.

## Key takeaways

- Stream the slow parts.
- Announce loading.
- Keep layout stable.
