---
title: "Server Actions"
description: "Change data from a form without writing an API."
order: 10
minutes: 14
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

## Key takeaways

- Forms can call the server directly.
- Treat input as untrusted.
- Refresh what changed.
