---
title: "Forms and validation"
description: "Collect input, explain mistakes and send it safely."
order: 10
minutes: 13
level: "Intermediate"
quiz:
  - question: "Why check form data again on the server?"
    options: ["Anyone can send a request without your form", "Browsers often delete the values typed", "React cannot read the values of inputs"]
    answer: 0
    explain: "Browser checks help users. They do not protect your data."
  - question: "Where should an error message appear?"
    options: ["Next to the field it is about", "Only in the browser console", "At the very end of the site"]
    answer: 0
    explain: "Link it to the input so screen readers announce it."
  - question: "What does a Zod schema give you in TypeScript?"
    options: ["One source for both checks and types", "A visual design for your form", "A database to hold the answers"]
    answer: 0
    explain: "z.infer creates the type from the schema."
task: "Build a sign-up form with email and password. Show clear errors and disable the button while it is sending."
solution: |
  const Schema = z.object({
    email: z.email('Enter a valid email'),
    password: z.string().min(8, 'Use at least 8 characters'),
  });
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(Schema) });
---

Forms are where users give you something, so make mistakes easy to fix.

## Built into React 19

For a small form, `useActionState` handles the result and the waiting state.

```tsx
import { useActionState } from 'react';

async function subscribe(_previous: string, data: FormData) {
  const email = String(data.get('email'));
  if (!email.includes('@')) return 'Enter a valid email address.';
  // send it to your server here
  return 'Thank you. You are subscribed.';
}

export default function Newsletter() {
  const [message, action, isPending] = useActionState(subscribe, '');
  return (
    <form action={action}>
      <label>Email <input name="email" type="email" required /></label>
      <button disabled={isPending}>{isPending ? 'Sending...' : 'Subscribe'}</button>
      <p role="status">{message}</p>
    </form>
  );
}
```

React clears an uncontrolled form after its action finishes. If the user must correct an error, keep their text with `defaultValue`.

## Larger forms

```bash
npm install react-hook-form @hookform/resolvers zod
```

```tsx
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

const Schema = z.object({ name: z.string().min(2, 'Enter your name') });

export default function Profile() {
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(Schema) });

  return (
    <form onSubmit={handleSubmit((values) => console.log(values))} noValidate>
      <label htmlFor="name">Name</label>
      <input id="name" {...register('name')} aria-invalid={Boolean(errors.name)} aria-describedby="name-error" />
      <p id="name-error">{errors.name?.message}</p>
      <button>Save</button>
    </form>
  );
}
```

## Key takeaways

- Label every field.
- Say what is wrong and how to fix it.
- The server checks everything again.
