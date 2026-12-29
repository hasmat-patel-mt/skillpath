---
title: "Caching with use cache"
description: "Reuse work, and know when it updates."
order: 9
minutes: 17
level: "Advanced"
quiz:
  - question: "Which directive marks a function or component as cacheable?"
    options: ["'use cache'","'use memory'","'use static'"]
    answer: 0
    explain: "It works with Cache Components."
  - question: "What does cacheLife set?"
    options: ["How long the result is reused","How large the page can be","How many users may visit"]
    answer: 0
    explain: "Pair every cache with a lifetime."
  - question: "What must never be cached and shared between users?"
    options: ["Their private data","The public course list","The site's footer"]
    answer: 0
    explain: "One person could see another's data."
task: "Cache a public list for hours and keep a per-user count uncached."
solution: |
  List: 'use cache' with cacheLife('hours'). Count: no cache, wrapped in Suspense.
---

With **Cache Components**, on by default in new projects (`cacheComponents: true`), nothing is cached unless you ask.

```tsx
import { cacheLife, cacheTag } from 'next/cache';

export async function getCourses() {
  'use cache';
  cacheLife('hours');
  cacheTag('courses');
  const response = await fetch('https://jsonplaceholder.typicode.com/posts');
  return response.json();
}
```

After a change, `updateTag('courses')` in a Server Action makes the next view fresh. `revalidatePath('/courses')` refreshes a page's data.

## Rule of thumb

| Data | Choice |
|---|---|
| Same for all, changes rarely | `'use cache'` |
| Personal or must be live | No cache, inside `<Suspense>` |

Older projects use a different caching model, so check the settings before copying advice.

## Worked example

The total on the home page is the same for everyone, so cache it. Each person’s own count stays live, in the summary from lesson 6.

`lib/stats.ts`:

```ts
import { cacheLife, cacheTag } from 'next/cache';
import { countAll } from './jobs';

// The same number for everybody, so it can be cached and shared.
export async function getTotal() {
  'use cache';
  cacheLife('hours');
  cacheTag('stats');
  return countAll();
}
```

`app/page.tsx`:

```tsx
import { getTotal } from '@/lib/stats';

export default async function Home() {
  const total = await getTotal();

  return (
    <>
      <h1>Job tracker</h1>
      <p>Keep every application in one place.</p>
      <p>{total} applications tracked so far.</p>
    </>
  );
}
```

The total is now reused until it expires or its tag is cleared. The next lesson clears the tag when a job is added.

## Common mistakes

| What you see | Why, and the fix |
|---|---|
| The number is old | That is the cache. Call `updateTag('stats')` after a change. |
| The build stops at `new Date()` | A prepared page cannot hold “now”. Read it inside a cached function, or after `await connection()` inside `<Suspense>`. |
| An error about cookies inside `'use cache'` | Cached results are shared. Read the cookie outside and pass what you need as an argument. |

## Key takeaways

- Cache on purpose.
- Give every cache a lifetime and a way to refresh.
- Never share private results.
