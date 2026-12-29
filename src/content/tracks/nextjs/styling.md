---
title: "Styling"
description: "Choose how styles are written."
order: 14
minutes: 13
level: "Beginner"
quiz:
  - question: "Where is global CSS usually imported?"
    options: ["The root layout","Every component file","The package.json file"]
    answer: 0
    explain: "It then applies to the whole app."
  - question: "What do CSS Modules give?"
    options: ["Class names local to a component","Styles that run on the database","Automatic translation of text"]
    answer: 0
    explain: "Names do not clash."
  - question: "Which is set up by default by create-next-app?"
    options: ["Tailwind CSS","Bootstrap","Sass only"]
    answer: 0
    explain: "You can use others as well."
task: "Style one card with a CSS Module and another with Tailwind."
solution: |
  import styles from './card.module.css';
---

```tsx
import styles from './card.module.css';

export function Card() {
  return (
    <div className={styles.card}>
      <p className="text-lg font-semibold">Tailwind works too</p>
    </div>
  );
}
```

| Option | Note |
|---|---|
| Global CSS | Base styles, imported in the root layout |
| CSS Modules | `name.module.css`, scoped |
| Tailwind CSS | Utility classes, set up by default |
| Sass | Add the `sass` package |
| CSS in JS | Check support with Server Components first |

## Worked example

Give each status its own colour with a CSS Module:

`app/jobs/status.module.css`:

```css
.badge { justify-self: start; padding: 0.15rem 0.6rem; border-radius: 999px; font-size: 0.8rem; font-weight: 700; }
.applied { background: #e0e7ff; color: #1e3a8a; }
.interview { background: #fef3c7; color: #78350f; }
.offer { background: #dcfce7; color: #14532d; }
```

`app/jobs/status.tsx`:

```tsx
import type { Status } from '@/lib/jobs';
import styles from './status.module.css';

export function StatusBadge({ status }: { status: Status }) {
  return <span className={`${styles.badge} ${styles[status]}`}>{status}</span>;
}
```

Import it in the list and the detail page:

```tsx
import { StatusBadge } from './status'; // in [id]/page.tsx: '../status'
```

In the list, add it after the role. On the detail page, use it in place of the status text:

```tsx
<span>{job.role}</span>
<StatusBadge status={job.status} />
```

![The job list with a summary line, filters, three jobs with coloured status badges and a form to add a job](./images/jobs-list.png)

## Common mistakes

| What you see | Why, and the fix |
|---|---|
| A badge has no colour | The class name in the CSS must be spelled like the status. |

## Key takeaways

- Pick one main method.
- Keep global CSS small.
- Server Components prefer styles without runtime code.
