---
title: "Server Actions"
description: "Change data from a form without writing an API."
order: 10
minutes: 26
level: "Intermediate"
quiz:
  - question: "What does 'use server' mark?"
    options: ["Functions the client can call on the server","A component that only draws in the browser","A file that is excluded from the build"]
    answer: 0
    explain: "The browser sends a request to run them."
  - question: "What must every action check?"
    options: ["Who the user is and the input","The colour of the submit button","The length of the file name"]
    answer: 0
    explain: "Actions can be called directly by anyone."
  - question: "What can refresh the page's data afterwards?"
    options: ["revalidatePath","alert","console.clear"]
    answer: 0
    explain: "Tell Next that the data changed."
task: "Add a form that creates a job, validates it and shows an error."
solution: |
  Use useActionState in a client form and return { error } from the action.
---

A **Server Action** is a server function you call from a form.

```tsx
'use server';

import { revalidatePath } from 'next/cache';

export async function addJob(formData: FormData) {
  const company = String(formData.get('company') ?? '').trim();
  if (!company) return;
  // check the signed-in user, then save to your database
  revalidatePath('/jobs');
}
```

```tsx
import { addJob } from './actions';

export default function NewJob() {
  return (
    <form action={addJob}>
      <label>Company <input name="company" required /></label>
      <button>Add</button>
    </form>
  );
}
```

The form works before scripts load. For messages and pending states use `useActionState`.

**An action is a public address.** Check permission and validate input inside it every time.

## Worked example

Now people can sign in, add, change and delete jobs. First a secret for `.env.local`. Use your own long random text:

```text
SESSION_SECRET=replace-this-with-a-long-random-text
```

Replace `lib/session.ts`. The cookie is signed, so nobody can make one up:

`lib/session.ts`:

```ts
import 'server-only';
import { createHmac, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

// The cookie holds "name.signature". Only this server can make the signature.
const sign = (name: string) => createHmac('sha256', process.env.SESSION_SECRET!).update(name).digest('hex');

export async function getUser() {
  const [name, signature = ''] = (await cookies()).get('session')?.value.split('.') ?? [];
  if (!name) return null;
  const expected = Buffer.from(sign(name));
  const given = Buffer.from(signature);
  return given.length === expected.length && timingSafeEqual(given, expected) ? name : null;
}

export async function requireUser() {
  const user = await getUser();
  if (!user) redirect('/sign-in');
  return user;
}

export async function startSession(name: string) {
  (await cookies()).set('session', `${name}.${sign(name)}`, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function endSession() {
  (await cookies()).delete('session');
}
```

Keep the input rules apart from Next.js:

`lib/validate.ts`:

```ts
// Plain code with no Next.js in it, so it is easy to test.
export function parseJob(input: Record<string, unknown>) {
  const text = (value: unknown) => (typeof value === 'string' ? value.trim() : '');
  const company = text(input.company);
  const role = text(input.role);

  if (company.length < 2) return { error: 'Enter the company name.' };
  if (!role) return { error: 'Enter the role.' };
  if (company.length > 80 || role.length > 80) return { error: 'Keep each field under 80 characters.' };
  return { company, role };
}
```

`app/sign-in/page.tsx`:

```tsx
import { signIn } from '@/app/actions';

export const metadata = { title: 'Sign in' };

export default function SignIn() {
  return (
    <>
      <h1>Sign in</h1>
      <p>A practice sign-in with no password. Use an auth library for real accounts.</p>
      <form action={signIn}>
        <label>
          Name
          <input name="name" required pattern="[A-Za-z]{2,20}" />
        </label>
        <button>Sign in</button>
      </form>
    </>
  );
}
```

`app/actions.ts`:

```ts
'use server';

import { revalidatePath, updateTag } from 'next/cache';
import { redirect } from 'next/navigation';
import * as db from '@/lib/jobs';
import { endSession, requireUser, startSession } from '@/lib/session';
import { parseJob } from '@/lib/validate';

export type FormState = { error?: string; company?: string; role?: string };

export async function signIn(formData: FormData) {
  const name = String(formData.get('name') ?? '').trim().toLowerCase();
  if (!/^[a-z]{2,20}$/.test(name)) return;
  await startSession(name);
  redirect('/jobs');
}

export async function signOut() {
  await endSession();
  redirect('/sign-in');
}

// An action is a public address: check who is asking and what they sent, every time.
export async function addJob(_previous: FormState, formData: FormData): Promise<FormState> {
  const owner = await requireUser();
  const input = Object.fromEntries(formData);
  const job = parseJob(input);
  // Send the typed values back, or the form would empty itself.
  if ('error' in job) return { error: job.error, company: String(input.company), role: String(input.role) };

  await db.addJob(owner, job.company, job.role);
  updateTag('stats'); // the home page total is old now, and this page is rendered again
  return {};
}

export async function changeStatus(formData: FormData) {
  const owner = await requireUser();
  const status = db.STATUSES.find((s) => s === formData.get('status'));
  if (!status) return;
  await db.setStatus(owner, Number(formData.get('id')), status);
  revalidatePath('/jobs', 'layout'); // the list, the summary and this page
}

export async function deleteJob(formData: FormData) {
  const owner = await requireUser();
  await db.removeJob(owner, Number(formData.get('id')));
  updateTag('stats');
  redirect('/jobs');
}
```

`app/jobs/job-form.tsx`:

```tsx
'use client';

import { useActionState } from 'react';
import { addJob, type FormState } from '@/app/actions';

export function JobForm() {
  const [state, action, pending] = useActionState(addJob, {} as FormState);

  return (
    <form action={action}>
      <label>
        Company
        <input name="company" required defaultValue={state.company} />
      </label>
      <label>
        Role
        <input name="role" required defaultValue={state.role} />
      </label>
      {state.error && <p role="alert">{state.error}</p>}
      <button disabled={pending}>{pending ? 'Adding...' : 'Add'}</button>
    </form>
  );
}
```

In `app/jobs/page.tsx`, add these imports:

```tsx
import { signOut } from '@/app/actions';
import { JobForm } from './job-form';
```

And put this under the list’s `<Suspense>`:

```tsx
<JobForm />
<form action={signOut}>
  <button>Sign out</button>
</form>
```

In `app/jobs/[id]/page.tsx`, import the two actions and add `STATUSES` to the `getJob` import. Then put the two forms above the “All jobs” link:

```tsx
import { changeStatus, deleteJob } from '@/app/actions';
import { getJob, STATUSES } from '@/lib/jobs'; // replaces the getJob line
```

```tsx
<form action={changeStatus}>
  <input type="hidden" name="id" value={job.id} />
  <label>
    Status
    <select key={job.status} name="status" defaultValue={job.status}>
      {STATUSES.map((s) => <option key={s}>{s}</option>)}
    </select>
  </label>
  <button>Save</button>
</form>
<form action={deleteJob}>
  <input type="hidden" name="id" value={job.id} />
  <button>Delete</button>
</form>
```

Sign in as `demo` to see the example rows. Sign in under another name and the list is empty.

## Common mistakes

| What you see | Why, and the fix |
|---|---|
| Save works, but the page shows the old value | Call `revalidatePath` or `updateTag`. In our test on Next.js 16.5.3, `refresh()` alone did not redraw this page. |
| The form empties itself after an error | React resets a form after its action. Return the typed values and use them as `defaultValue`. |
| `redirect` does nothing inside `try` | It works by throwing. Call it after the `try` block. |

## Key takeaways

- Forms can call the server directly.
- Treat input as untrusted.
- Refresh what changed.
