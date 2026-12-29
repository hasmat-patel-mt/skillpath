---
title: "Shared state and state libraries"
description: "Decide where data lives before you add a tool."
order: 12
minutes: 16
level: "Intermediate"
quiz:
  - question: "Where should data from your API usually live?"
    options: ["In a data library's cache", "Copied into a global store", "In a ref inside each component"]
    answer: 0
    explain: "Copying server data means keeping two versions in step."
  - question: "What should you try before adding a state library?"
    options: ["Local state and lifting it up", "Two libraries to compare speed", "A global variable outside React"]
    answer: 0
    explain: "Most apps need less global state than expected."
  - question: "Why select only one value from a Zustand store?"
    options: ["The component redraws only when it changes", "The store becomes smaller in memory", "The value can no longer be edited"]
    answer: 0
    explain: "A selector narrows what the component listens to."
task: "Move a shopping cart into a Zustand store. Show the count in the header and the items on another screen."
solution: |
  const count = useCart((s) => s.items.length); // header
  const items = useCart((s) => s.items);        // cart screen
---

Before choosing a tool, ask what kind of data you have.

| Kind of data | Where it goes |
|---|---|
| Used by one component | `useState` |
| Shared by a few nearby | The closest common parent |
| Needed across the app, changes rarely | Context |
| Needed across the app, changes often | A state library |
| Comes from a server | A data library |
| Should survive sharing a link | The address |

## Zustand

```bash
npm install zustand
```

```tsx
import { create } from 'zustand';

interface CartState {
  items: string[];
  add: (item: string) => void;
}

const useCart = create<CartState>()((set) => ({
  items: [],
  add: (item) => set((state) => ({ items: [...state.items, item] })),
}));

export default function Header() {
  const count = useCart((state) => state.items.length);
  const add = useCart((state) => state.add);
  return (
    <button type="button" onClick={() => add('Pen')}>
      Cart ({count})
    </button>
  );
}
```

There is no provider to add, and any component can call `useCart`.

## Others you may meet

Jotai builds state from small atoms. MobX tracks changes automatically. Redux Toolkit is common in older and larger codebases, so learn to read it if your team uses it.

## Worked example

A small store outside React, read by two components. It is the idea behind Zustand:

`src/store.ts`:

```ts
import { useSyncExternalStore } from 'react';

// state that lives outside any component
let saved: string[] = [];
const listeners = new Set<() => void>();

export function save(company: string) {
  saved = [...saved, company]; // a new array, so React sees the change
  listeners.forEach((changed) => changed());
}

export const useSaved = () =>
  useSyncExternalStore(
    (changed) => {
      listeners.add(changed);
      return () => listeners.delete(changed);
    },
    () => saved,
  );
```

`src/App.tsx`:

```tsx
import { save, useSaved } from './store.ts';

function Header() {
  return <p>Saved jobs: {useSaved().length}</p>;
}

function Job({ company }: { company: string }) {
  const saved = useSaved().includes(company);
  return (
    <button type="button" disabled={saved} onClick={() => save(company)}>
      {saved ? 'Saved' : `Save ${company}`}
    </button>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <Job company="Acme" />
      <Job company="Globex" />
    </>
  );
}
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Changing the stored array in place | React will not notice. Make a new one. |
| Server data copied into a store | Let a data library own it. |
| A global store for one form | Local state is enough. |

## Key takeaways

- Keep state close to where it is used.
- Server data is not app state.
- Add a library when you feel the need, not before.
