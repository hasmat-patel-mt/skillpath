---
title: "Checkpoint 3: the front end in React"
description: "Rebuild the screens as components and style them with Tailwind."
order: 4
minutes: 14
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

## Key takeaways

- Components mirror the parts of the screen.
- Utilities keep styles next to the markup.
- Put data access behind one small module.
