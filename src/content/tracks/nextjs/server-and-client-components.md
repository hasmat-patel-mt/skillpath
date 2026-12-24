---
title: "Server and client components"
description: "Decide which code runs where."
order: 5
minutes: 14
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

## Key takeaways

- Server by default.
- Client for interaction.
- Secrets stay on the server.
