---
title: "Pages and layouts"
description: "Turn folders into addresses and share the frame."
order: 3
minutes: 11
level: "Beginner"
quiz:
  - question: "Which file makes a folder reachable at an address?"
    options: ["page.tsx","index.css","layout.json"]
    answer: 0
    explain: "A folder alone is not a page."
  - question: "What does a layout keep when you move between its pages?"
    options: ["Its state and elements","Nothing at all","Only the page title"]
    answer: 0
    explain: "It is not rebuilt on navigation."
  - question: "What must the root layout contain?"
    options: ["html and body tags","A database query","A sign in form"]
    answer: 0
    explain: "It defines the document."
task: "Add /courses and /courses/help with a shared menu."
solution: |
  app/courses/layout.tsx, app/courses/page.tsx, app/courses/help/page.tsx
---

```text
app/layout.tsx              every page
app/page.tsx                /
app/courses/layout.tsx      everything under /courses
app/courses/page.tsx        /courses
app/courses/help/page.tsx   /courses/help
```

```tsx
import type { ReactNode } from 'react';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header>Tracker</header>
        <main>{children}</main>
      </body>
    </html>
  );
}
```

Layouts wrap the pages below them and stay mounted while you move around, so a menu keeps its state.

A **template** (`template.tsx`) is like a layout but is created again on each navigation. You rarely need it.

## Key takeaways

- Folder for the address, `page.tsx` for the screen.
- Layouts nest and persist.
- Keep shared frame in layouts.
