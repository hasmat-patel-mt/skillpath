---
title: "Caching with use cache"
description: "Reuse work, and know when it updates."
order: 9
minutes: 13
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

## Key takeaways

- Cache on purpose.
- Give every cache a lifetime and a way to refresh.
- Never share private results.
