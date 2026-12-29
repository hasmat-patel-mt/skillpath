---
title: "Custom hooks and performance"
description: "Reuse logic, and speed up only what is really slow."
order: 7
minutes: 16
level: "Intermediate"
quiz:
  - question: "What makes a function a custom hook?"
    options: ["It starts with use and calls other hooks", "It returns markup to show on screen", "It runs only when the page first loads"]
    answer: 0
    explain: "A custom hook is how you share stateful logic."
  - question: "Where may you call a hook?"
    options: ["At the top level of a component or hook", "Inside any if statement or loop", "In an ordinary event handler"]
    answer: 0
    explain: "React relies on hooks being called in the same order every time."
  - question: "What should you do before adding useMemo?"
    options: ["Measure to find what is actually slow", "Wrap every value in the component", "Move all state into one context"]
    answer: 0
    explain: "Unneeded memoising adds code without a benefit."
task: "Write useOnline, a hook that returns whether the browser is online, and use it to show a warning."
solution: |
  function useOnline() {
    const [online, setOnline] = useState(navigator.onLine);
    useEffect(() => {
      const update = () => setOnline(navigator.onLine);
      window.addEventListener('online', update);
      window.addEventListener('offline', update);
      return () => {
        window.removeEventListener('online', update);
        window.removeEventListener('offline', update);
      };
    }, []);
    return online;
  }
---

A **custom hook** moves logic out of a component so others can use it.

## Write one

```tsx
import { useEffect, useState } from 'react';

function useStored(key: string, initial: string) {
  const [value, setValue] = useState(() => localStorage.getItem(key) ?? initial);

  useEffect(() => {
    localStorage.setItem(key, value);
  }, [key, value]);

  return [value, setValue] as const;
}

export default function Settings() {
  const [name, setName] = useStored('name', '');
  return (
    <label>
      Name <input value={name} onChange={(e) => setName(e.target.value)} />
    </label>
  );
}
```

Each component that calls a hook gets its **own** state. Hooks share logic, not data.

## The rules of hooks

- Call them at the top level, not inside conditions or loops.
- Call them only from components and other hooks.
- Use the linter that comes with your project. It catches both mistakes.

## Performance

A component redraws when its state changes, when its parent redraws or when a context it reads changes. That is usually fast enough.

When something is slow:

1. Measure with the React Developer Tools profiler.
2. Move state closer to where it is used.
3. Then consider `useMemo` for a heavy calculation, or `useCallback` and `memo` to avoid redraws.

The **React Compiler** is stable and can add much of this for you. It is optional, so check whether your project uses it.

## Worked example

A hook that keeps state after a reload, and survives damaged storage:

`src/use-stored.ts`:

```ts
import { useEffect, useState } from 'react';

// state that survives a reload
export function useStored<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved === null ? initial : (JSON.parse(saved) as T);
    } catch {
      return initial; // damaged or blocked storage
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue] as const;
}
```

`src/App.tsx`:

```tsx
import { useStored } from './use-stored.ts';

export default function App() {
  const [companies, setCompanies] = useStored<string[]>('companies', []);

  return (
    <>
      <button type="button" onClick={() => setCompanies((all) => [...all, `Company ${all.length + 1}`])}>Add</button>
      <p>{companies.join(', ') || 'No applications yet.'}</p>
    </>
  );
}
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| A hook called inside an `if` | Call hooks at the top, every time. |
| A function named without `use` that calls hooks | Start the name with `use`. |
| `useMemo` everywhere | Measure first. |

## Key takeaways

- Put repeated logic in a hook.
- Follow the rules of hooks.
- Measure first.
