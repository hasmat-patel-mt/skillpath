---
title: "Route handlers"
description: "Build API endpoints inside the app."
order: 11
minutes: 11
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

## Key takeaways

- Method names become exports.
- Validate every request.
- Use them for outside callers.
