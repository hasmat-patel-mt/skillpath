---
title: "Links, dynamic routes and redirects"
description: "Move between pages and read the address."
order: 4
minutes: 18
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

`app/jobs/[id]/page.tsx`:

```tsx
import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getJob } from '@/lib/jobs';
import { requireUser } from '@/lib/session';

type Props = { params: Promise<{ id: string }> };

export default function JobPage({ params }: Props) {
  return (
    <Suspense fallback={<p role="status">Loading job...</p>}>
      <JobDetail params={params} />
    </Suspense>
  );
}

async function JobDetail({ params }: Props) {
  const { id } = await params;
  const job = await getJob(await requireUser(), Number(id));
  if (!job) notFound();

  return (
    <>
      <h1>{job.company}</h1>
      <p>{job.role}: {job.status}</p>

      <p><Link href="/jobs">All jobs</Link></p>
    </>
  );
}
```

`params` and `searchParams` are **Promises**. New projects also turn on Cache Components, so a page that waits for them needs a `loading.tsx` or a `<Suspense>` above it (lesson 6). Next.js reports an error if it is missing.

## Also

- `searchParams` holds `?filter=open`, so filters survive sharing a link.
- `redirect('/sign-in')` from `next/navigation` sends the user elsewhere.
- Permanent redirects can be listed in `next.config.ts`.

## Worked example

The page above needs data, a list and a “not found” page. Start with example data:

`lib/jobs.ts`:

```ts
export type Job = { id: number; owner: string; company: string; role: string; status: 'applied' | 'interview' | 'offer' };

// Example data. Lesson 8 replaces this file with a real database.
const jobs: Job[] = [
  { id: 1, owner: 'demo', company: 'Acme', role: 'Front-end developer', status: 'applied' },
  { id: 2, owner: 'demo', company: 'Globex', role: 'Next.js developer', status: 'interview' },
];

export async function listJobs(owner: string, status?: string) {
  return jobs.filter((job) => job.owner === owner && (!status || job.status === status));
}

export async function getJob(owner: string, id: number) {
  return jobs.find((job) => job.owner === owner && job.id === id);
}
```

`lib/session.ts`:

```ts
// Who is looking? Always "demo" for now. Lesson 10 replaces this with a real sign-in.
export async function requireUser() {
  return 'demo';
}
```

`app/jobs/page.tsx`:

```tsx
import { Suspense } from 'react';
import Link from 'next/link';
import { listJobs } from '@/lib/jobs';
import { requireUser } from '@/lib/session';

export const metadata = { title: 'Jobs' };

type Props = { searchParams: Promise<{ status?: string }> };

export default function JobsPage({ searchParams }: Props) {
  return (
    <>
      <h1>Your applications</h1>
      <Suspense fallback={<p role="status">Loading jobs...</p>}>
        <JobList searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function JobList({ searchParams }: Props) {
  const { status } = await searchParams;
  const jobs = await listJobs(await requireUser(), status);

  return (
    <>
      <nav className="filters" aria-label="Filter by status">
        {['all', 'applied', 'interview', 'offer'].map((s) => (
          <Link key={s} href={s === 'all' ? '/jobs' : `/jobs?status=${s}`} aria-current={(status ?? 'all') === s ? 'page' : undefined}>
            {s}
          </Link>
        ))}
      </nav>
      {jobs.length === 0 ? (
        <p>No jobs here yet.</p>
      ) : (
        <ul className="jobs">
          {jobs.map((job) => (
            <li key={job.id}>
              <Link href={`/jobs/${job.id}`}>{job.company}</Link>
              <span>{job.role}</span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
```

`app/jobs/[id]/not-found.tsx`:

```tsx
import Link from 'next/link';

export default function NotFound() {
  return (
    <>
      <h1>No such job</h1>
      <Link href="/jobs">All jobs</Link>
    </>
  );
}
```

Open `/jobs`, choose a filter, then a job. Then try `/jobs/999`.

## Common mistakes

| What you see | Why, and the fix |
|---|---|
| The build stops: “uncached or runtime data during prerendering” | Await `params` or `searchParams` inside `<Suspense>`, or add `loading.tsx`. |
| `/jobs/999` shows “No such job” but answers 200 | The page had already started to send when the job was found missing. |
| Every job says it does not exist | The address gives text. Turn it into a number: `Number(id)`. |

## Key takeaways

- Brackets for variable parts.
- Await the parameters.
- Handle the missing record.
