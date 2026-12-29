---
title: "Capstone: a job tracker in Next.js"
description: "Build and deploy a full app."
order: 19
minutes: 35
level: "Intermediate"
quiz:
  - question: "Which parts should be client components?"
    options: ["Only the interactive ones","Every file in the project","The database queries"]
    answer: 0
    explain: "Keep the rest on the server."
  - question: "What must a server action do before saving?"
    options: ["Check the user and the input","Show an animation first","Reload the whole browser"]
    answer: 0
    explain: "It is publicly reachable."
  - question: "What completes the project?"
    options: ["A live link and a readme","A folder on your laptop","A screenshot of the code"]
    answer: 0
    explain: "Others should be able to use it."
task: "Build and deploy the tracker, then ask someone else to use it."
solution: |
  Order: list and detail, form with action, database, sign-in, loading and errors, tests, deploy.
---

## Must have

- List, detail, add, edit and delete.
- Server Components for reading, Server Actions for writing.
- A database with each user seeing only their own rows.
- Loading, empty, error and not found states.
- Unique titles and accessible forms.
- One end to end test.
- Deployed.

## Stretch

Caching with tags, a modal with intercepting routes, two languages or an AI summary with its own tests.

## Your files so far

```text
app/layout.tsx, page.tsx, globals.css
app/sign-in/page.tsx            sign in
app/jobs/page.tsx               list and filter
app/jobs/[id]/page.tsx          one job
app/jobs/@modal/...             the same job in a modal
app/actions.ts                  every change
app/api/jobs/route.ts           for other programs
lib/jobs.ts, session.ts         data and who is asking
lib/stats.ts, validate.ts       cache and input rules
proxy.ts, instrumentation.ts    checks and logs
```

To finish the “must have” list, add a form that edits the company and role. Then replace the practice sign-in with an auth library.

## It is done when

1. A second person sees none of your jobs
2. A blank company shows a message
3. A new job appears without reloading
4. A wrong address shows “No such job”
5. It works with a keyboard and on a phone
6. It is live, with its own secret

## Key takeaways

- Keep the client small.
- Secure every write.
- Ship it.
