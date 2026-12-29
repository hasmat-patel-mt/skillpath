---
title: "Server and client components"
description: "Decide which code runs where."
order: 5
minutes: 18
level: "Intermediate"
quiz:
  - question: "What are pages in the app folder by default?"
    options: ["Server Components","Client Components","Static text files"]
    answer: 0
    explain: "They run on the server unless you say otherwise."
  - question: "When do you add 'use client'?"
    options: ["For state, effects or event handlers","For reading from the database","For every file in the project"]
    answer: 0
    explain: "Interaction needs the browser."
  - question: "What can a server component pass to a client one?"
    options: ["Values that can be serialised","Any function it likes","A live database connection"]
    answer: 0
    explain: "Props cross the network."
task: "Make a page that lists items on the server with one client button to like each."
solution: |
  page.tsx stays a server component; like-button.tsx starts with 'use client'.
---

A **Server Component** runs on the server. It can query data and keep secrets, and sends no JavaScript of its own. A **Client Component** also runs in the browser, so it can use state and events.

```tsx
'use client';

import { useState } from 'react';

export function LikeButton() {
  const [likes, setLikes] = useState(0);
  return <button onClick={() => setLikes(likes + 1)}>Likes: {likes}</button>;
}
```

```tsx
import { LikeButton } from './like-button';

export default function Page() {
  return (
    <article>
      <h1>Rendered on the server</h1>
      <LikeButton />
    </article>
  );
}
```

## Guidance

- Keep `'use client'` on small leaves, not on whole pages.
- Pass server-rendered content into client components as `children`.
- Import `server-only` in files that must never reach the browser.

## Worked example

A button that shows interview tips. The button runs in the browser. The tips are rendered on the server and passed in as `children`.

`app/jobs/[id]/reveal.tsx`:

```tsx
'use client';

import { useState, type ReactNode } from 'react';

export function Reveal({ label, children }: { label: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
        {label}
      </button>
      {open && children}
    </div>
  );
}
```

In `app/jobs/[id]/page.tsx`, import it:

```tsx
import { Reveal } from './reveal';
```

Add the tips above the components:

```tsx
const TIPS = {
  applied: 'Note where you found the job and when to follow up.',
  interview: 'Prepare one project you can explain from start to finish.',
  offer: 'Ask for the details in writing before you answer.',
};
```

And put this under the role and status:

```tsx
<Reveal label="How to prepare">
  <p>{TIPS[job.status]}</p>
</Reveal>
```

## Common mistakes

| What you see | Why, and the fix |
|---|---|
| An error about `useState` in a server component | Add `'use client'` at the top of the file that uses it. |
| An error about passing a function to a client component | Only values that can be serialised cross over. Server Actions are the exception. |

## Key takeaways

- Server by default.
- Client for interaction.
- Secrets stay on the server.
