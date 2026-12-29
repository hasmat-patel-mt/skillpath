---
title: "Route handlers"
description: "Build API endpoints inside the app."
order: 11
minutes: 15
level: "Intermediate"
quiz:
  - question: "Which file defines an API endpoint?"
    options: ["route.ts","page.api","server.css"]
    answer: 0
    explain: "It exports functions named after methods."
  - question: "Can route.ts and page.tsx share one folder?"
    options: ["No","Yes, always","Only in production"]
    answer: 0
    explain: "Both would answer the same address."
  - question: "When is a route handler useful?"
    options: ["Another system must call your app","A form in your own page saves","A component needs local state"]
    answer: 0
    explain: "Webhooks and mobile apps need addresses."
task: "Create GET and POST /api/jobs with validation and correct status codes."
solution: |
  app/api/jobs/route.ts exporting GET and POST.
---

```ts
const jobs = [{ id: 1, company: 'Acme' }];

export async function GET() {
  return Response.json(jobs);
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (typeof body?.company !== 'string' || !body.company.trim()) {
    return Response.json({ error: 'company is required' }, { status: 400 });
  }
  const job = { id: jobs.length + 1, company: body.company.trim() };
  jobs.push(job);
  return Response.json(job, { status: 201 });
}
```

Save it as `app/api/jobs/route.ts`. Memory is lost on restart and not shared between servers, so use a database for real data.

For your own pages, Server Components and Server Actions are usually simpler.

## Worked example

The same jobs for another program. It checks the session and the input, and answers with the right status. Replace `app/api/jobs/route.ts`:

`app/api/jobs/route.ts`:

```ts
import { revalidateTag } from 'next/cache';
import * as db from '@/lib/jobs';
import { getUser } from '@/lib/session';
import { parseJob } from '@/lib/validate';

const signInFirst = () => Response.json({ error: 'Sign in first' }, { status: 401 });

export async function GET() {
  const owner = await getUser();
  if (!owner) return signInFirst();
  return Response.json(await db.listJobs(owner));
}

export async function POST(request: Request) {
  const owner = await getUser();
  if (!owner) return signInFirst();

  const job = parseJob((await request.json().catch(() => null)) ?? {});
  if ('error' in job) return Response.json(job, { status: 400 });

  await db.addJob(owner, job.company, job.role);
  revalidateTag('stats', 'max'); // updateTag works only in Server Actions
  return Response.json(job, { status: 201 });
}
```

| Request | Answer |
|---|---|
| No session | 401 |
| Body that is not JSON, or a blank company | 400 |
| A good job | 201 |

## Common mistakes

| What you see | Why, and the fix |
|---|---|
| `updateTag` fails here | It works only in Server Actions. Use `revalidateTag('stats', 'max')`. |
| 401 from another tool, though you are signed in | The tool does not have your browser’s cookie. |

## Key takeaways

- Method names become exports.
- Validate every request.
- Use them for outside callers.
