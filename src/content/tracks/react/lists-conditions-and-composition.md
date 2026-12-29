---
title: "Lists, conditions and composition"
description: "Show many items, handle empty states and combine components."
order: 4
minutes: 14
level: "Beginner"
quiz:
  - question: "Why does each list item need a key?"
    options: ["So React knows which item is which", "So the list is sorted by the key", "So each item can have its own style"]
    answer: 0
    explain: "A stable key lets React keep the right state with the right item."
  - question: "What is wrong with {items.length && <List />}?"
    options: ["It shows a 0 when the list is empty", "It never shows the list at all", "It sorts the items in reverse"]
    answer: 0
    explain: "Zero is a value React will print. Compare with items.length > 0."
  - question: "What is composition?"
    options: ["Building parts by putting components inside others", "Copying one component into several files", "Joining all components into one large one"]
    answer: 0
    explain: "Children and props let small pieces fit together."
task: "Show a list of tasks with a filter for all, open and done. Show a friendly message when the filtered list is empty."
solution: |
  const [filter, setFilter] = useState<'all' | 'open' | 'done'>('all');
  const shown = tasks.filter((t) => filter === 'all' || t.done === (filter === 'done'));
  // shown is calculated, not stored in state
  return shown.length === 0
    ? <p>Nothing here yet.</p>
    : <ul>{shown.map((t) => <li key={t.id}>{t.title}</li>)}</ul>;
---

Most screens are lists with rules: show this, hide that, say something when there is nothing.

## Lists and conditions

```tsx
import type { ReactNode } from 'react';

interface Course { id: string; title: string; done: boolean }

function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export default function Courses({ courses }: { courses: Course[] }) {
  return (
    <Card title="Your courses">
      {courses.length === 0 ? (
        <p>You have not started a course.</p>
      ) : (
        <ul>
          {courses.map((course) => (
            <li key={course.id}>
              {course.title} {course.done && <span>(done)</span>}
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
```

## Choosing keys

Use an ID from your data. An array position is only safe if the list never changes order.

## Composition

`Card` does not know what is inside it. That makes it useful everywhere. When a component needs many yes-or-no props, try passing in pieces as `children` instead.

## Older patterns you may meet

Existing code sometimes uses **render props** (a function passed as a prop that returns markup) or **higher-order components** (a function that wraps a component). Today, custom hooks often do those jobs more simply. You meet them in lesson 7.

## Worked example

Filter a list without storing a second copy, and say when it is empty:

`src/App.tsx`:

```tsx
import { useState } from 'react';

const ALL = [
  { id: 1, company: 'Acme', status: 'applied' },
  { id: 2, company: 'Globex', status: 'interview' },
];

export default function App() {
  const [status, setStatus] = useState('all');
  const shown = ALL.filter((a) => status === 'all' || a.status === status); // worked out, not stored

  return (
    <>
      {['all', 'applied', 'interview', 'offer'].map((s) => (
        <button key={s} type="button" aria-pressed={s === status} onClick={() => setStatus(s)}>
          {s}
        </button>
      ))}
      {shown.length === 0 ? (
        <p>Nothing with this status yet.</p>
      ) : (
        <ul>
          {shown.map((a) => (
            <li key={a.id}>{a.company}</li>
          ))}
        </ul>
      )}
    </>
  );
}
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| The position as the key | Use a stable ID. |
| `{items.length && <List />}` printing `0` | Write `items.length > 0 &&`. |
| Keeping the filtered list in state | Work it out while drawing. |

## Key takeaways

- Give every list item a stable key.
- Design the empty state.
- Prefer composition to long lists of options.
