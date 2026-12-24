---
title: "Links, dynamic routes and redirects"
description: "Move between pages and read the address."
order: 4
minutes: 13
level: "Beginner"
quiz:
  - question: "In Next.js 16, what type is params?"
    options: ["A Promise you await","A plain object","A string of JSON"]
    answer: 0
    explain: "Await it before reading a value."
  - question: "What should you use for internal links?"
    options: ["The Link component","A button that reloads","A form with no action"]
    answer: 0
    explain: "It navigates without a full page load."
  - question: "What does notFound() do?"
    options: ["Shows the not found page","Restarts the whole server","Deletes the current route"]
    answer: 0
    explain: "Use it when the record does not exist."
task: "Build a list and a detail page, with a not found page for unknown ids."
solution: |
  app/jobs/[id]/page.tsx, app/jobs/[id]/loading.tsx, app/jobs/[id]/not-found.tsx
---

A folder in square brackets matches any value.

```tsx
import Link from 'next/link';
import { notFound } from 'next/navigation';

const jobs = [{ id: '1', company: 'Acme' }];

export default async function Job({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const job = jobs.find((j) => j.id === id);
  if (!job) notFound();

  return (
    <>
      <h1>{job.company}</h1>
      <Link href="/jobs">All jobs</Link>
    </>
  );
}
```

`params` and `searchParams` are **Promises**. New projects also turn on Cache Components, so a page that waits for them needs a `loading.tsx` or a `<Suspense>` above it (lesson 6). Next.js reports an error if it is missing.

## Also

- `searchParams` holds `?filter=open`, so filters survive sharing a link.
- `redirect('/sign-in')` from `next/navigation` sends the user elsewhere.
- Permanent redirects can be listed in `next.config.ts`.

## Key takeaways

- Brackets for variable parts.
- Await the parameters.
- Handle the missing record.
