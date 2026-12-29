---
title: "Pages and layouts"
description: "Turn folders into addresses and share the frame."
order: 3
minutes: 16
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

`app/layout.tsx`:

```tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'Tracker', template: '%s · Tracker' },
  description: 'Keep track of your job applications.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header>
          <strong>Tracker</strong>
          <nav>
            <Link href="/">Home</Link>
            <Link href="/jobs">Jobs</Link>
            <Link href="/help">Help</Link>
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
```

Layouts wrap the pages below them and stay mounted while you move around, so a menu keeps its state.

A **template** (`template.tsx`) is like a layout but is created again on each navigation. You rarely need it.

## Worked example

In the layout, `%s` in the title template is replaced by each page’s own title. Now add the styles to the end of `app/globals.css`. They cover the whole course:

```css
body { margin: 0; font-family: system-ui, sans-serif; color: #17191f; background: #fff; }
header, nav { display: flex; flex-wrap: wrap; align-items: center; gap: 1rem; }
header { padding: 1rem 1.5rem; border-bottom: 1px solid #e5e7eb; }
header strong { margin-right: auto; }
main { max-width: 36rem; margin: 0 auto; padding: 1.5rem; }
h1, h2 { font-size: 1.6rem; font-weight: 700; margin-bottom: 0.75rem; }
a { color: #1d4ed8; }
img { max-width: 100%; height: auto; border-radius: 0.5rem; }
.filters { margin-block: 1rem; text-transform: capitalize; }
.filters [aria-current='page'] { font-weight: 700; text-decoration: underline; }
.jobs li { display: grid; grid-template-columns: 1fr 1.5fr 5.5rem; gap: 1rem; align-items: center; padding-block: 0.75rem; border-bottom: 1px solid #e5e7eb; }
form { display: grid; gap: 0.75rem; margin-block: 1.25rem; }
label { display: grid; gap: 0.25rem; font-weight: 600; }
input, select { padding: 0.5rem 0.75rem; border: 1px solid #9ca3af; border-radius: 0.5rem; font: inherit; }
button { justify-self: start; padding: 0.55rem 1.25rem; border: 0; border-radius: 0.5rem; background: #17191f; color: #fff; font-weight: 600; cursor: pointer; }
button:disabled { background: #9ca3af; }
[role='alert'] { color: #b91c1c; }
dialog { width: min(90vw, 24rem); margin: auto; padding: 1.5rem; border: 1px solid #e5e7eb; border-radius: 0.75rem; }
dialog::backdrop { background: rgb(0 0 0 / 0.5); }
```

`app/page.tsx`:

```tsx
export default function Home() {
  return (
    <>
      <h1>Job tracker</h1>
      <p>Keep every application in one place.</p>
    </>
  );
}
```

`app/help/page.tsx`:

```tsx
export const metadata = { title: 'Help' };

export default function Help() {
  return (
    <>
      <h1>Help</h1>
      <p>Add a job, then change its status as you hear back.</p>
    </>
  );
}
```

Open `/help` and the header stays while the page changes. `/jobs` comes next.

## Common mistakes

| What you see | Why, and the fix |
|---|---|
| A 404 for a folder you made | The file inside must be named `page.tsx`. |
| The menu resets on every page | It is inside a page. Move it to a layout. |

## Key takeaways

- Folder for the address, `page.tsx` for the screen.
- Layouts nest and persist.
- Keep shared frame in layouts.
