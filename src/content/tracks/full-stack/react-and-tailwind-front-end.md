---
title: "Checkpoint 3: the front end in React"
description: "Rebuild the screens as components and style them with Tailwind."
order: 4
minutes: 18
level: "Intermediate"
quiz:
  - question: "Why move from plain JavaScript to React here?"
    options: ["Keeping the screen and data in step gets hard", "Plain JavaScript cannot add items to a list", "Browsers no longer run plain JavaScript"]
    answer: 0
    explain: "As screens grow, updating by hand causes bugs."
  - question: "What does a Tailwind class like p-4 do?"
    options: ["Adds padding", "Picks a page", "Prints a value"]
    answer: 0
    explain: "Each utility class does one small styling job."
  - question: "Where should the list of applications live?"
    options: ["In the closest parent that needs it", "In a global variable outside React", "Copied into every child component"]
    answer: 0
    explain: "One source of truth, passed down as props."
task: "Rebuild checkpoint 1 in React with three components: a form, a list and one item."
solution: |
  <App>
    <AddForm onAdd={add} />
    <ApplicationList items={items} onDelete={remove} />
  </App>
---

Now rebuild the same app with components. If React is new to you, take lessons 1 to 4 of the [React course](/courses/react/) first.

## Set up

```bash
npm create vite@latest tracker -- --template react-ts
cd tracker
npm install tailwindcss @tailwindcss/vite
```

```ts
// vite.config.ts
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

```css
/* src/index.css */
@import "tailwindcss";
```

## A component with utility classes

```tsx
export default function Item({ company }: { company: string }) {
  return (
    <li className="flex items-center justify-between rounded-lg border p-4">
      <span className="font-semibold">{company}</span>
    </li>
  );
}
```

## Plan for the server

Keep every read and write of data in one file, such as `api.ts`. Today it uses `localStorage`. In checkpoint 5 it will call your API, and the components will hardly change.

## Worked example

The data module, `src/api.ts`:

```ts
// The only file that knows where the data lives.
export type Application = { id: number; company: string };

const read = (): Application[] => JSON.parse(localStorage.getItem('applications') ?? '[]');

export async function list() {
  return read();
}

export async function add(company: string) {
  const item = { id: Date.now(), company };
  localStorage.setItem('applications', JSON.stringify([...read(), item]));
  return item;
}
```

And `src/App.tsx`, which uses the `Item` component above (saved as `src/Item.tsx`):

```tsx
import { useEffect, useState } from 'react';
import * as api from './api';
import Item from './Item';

export default function App() {
  const [items, setItems] = useState<api.Application[]>([]);

  useEffect(() => {
    api.list().then(setItems);
  }, []);

  async function add(data: FormData) {
    const company = String(data.get('company')).trim();
    if (!company) return;
    const item = await api.add(company);
    setItems((now) => [...now, item]);
  }

  return (
    <main className="mx-auto max-w-md p-6">
      <h1 className="text-2xl font-bold">Job applications</h1>
      <form action={add} className="my-4 flex items-end gap-2">
        <label className="grid flex-1 gap-1">
          Company
          <input name="company" required className="rounded-lg border p-2" />
        </label>
        <button className="rounded-lg bg-slate-900 px-4 py-2 text-white">Add</button>
      </form>
      {items.length === 0 && <p>No applications yet.</p>}
      <ul className="grid gap-2">
        {items.map((item) => (
          <Item key={item.id} company={item.company} />
        ))}
      </ul>
    </main>
  );
}
```

Run `npm run dev`. When the server arrives, only `api.ts` changes.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Changing the array with `push` | React will not notice. Make a new array. |
| A list with no `key` | Use a stable ID, not the position. |
| Fetching inside every component | Keep reads and writes in one module. |

## Key takeaways

- Components mirror the parts of the screen.
- Utilities keep styles next to the markup.
- Put data access behind one small module.
