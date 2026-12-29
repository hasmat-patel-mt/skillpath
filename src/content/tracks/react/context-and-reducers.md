---
title: "Context and reducers"
description: "Share data without passing it through every level."
order: 6
minutes: 17
level: "Intermediate"
quiz:
  - question: "What problem does context solve?"
    options: ["Passing data through many layers that ignore it", "Making a slow list draw much faster", "Saving data after the page is closed"]
    answer: 0
    explain: "Any component inside the provider can read the value."
  - question: "What should a reducer function do?"
    options: ["Return the next state without changing the old one", "Send a request and wait for the reply", "Edit the page to match the new state"]
    answer: 0
    explain: "A reducer is a plain calculation from state and action to new state."
  - question: "When is useReducer a good choice?"
    options: ["When several actions change related state", "When there is one on and off switch", "When the value never changes at all"]
    answer: 0
    explain: "It keeps the rules for changes in one place."
task: "Build a theme switch: a context that holds 'light' or 'dark', a button deep in the tree that changes it and a component that shows it."
solution: |
  const Theme = createContext<{ theme: string; toggle: () => void } | null>(null);
  // In App:
  <Theme value={{ theme, toggle: () => setTheme((t) => (t === 'light' ? 'dark' : 'light')) }}>
    <Page />
  </Theme>
  // Deep inside:
  const value = useContext(Theme);
---

Passing a prop through five components that do not use it is tiring. **Context** lets a deeply placed component read a value directly.

## A reducer shared with context

```tsx
import { createContext, useContext, useReducer, type Dispatch } from 'react';

type Action = { type: 'add'; item: string } | { type: 'clear' };

function cartReducer(items: string[], action: Action): string[] {
  switch (action.type) {
    case 'add': return [...items, action.item];
    case 'clear': return [];
  }
}

const Cart = createContext<{ items: string[]; dispatch: Dispatch<Action> } | null>(null);

function useCart() {
  const cart = useContext(Cart);
  if (!cart) throw new Error('useCart needs a Cart provider above it');
  return cart;
}

function Buttons() {
  const { items, dispatch } = useCart();
  return (
    <>
      <p>{items.length} items</p>
      <button type="button" onClick={() => dispatch({ type: 'add', item: 'Pen' })}>Add pen</button>
      <button type="button" onClick={() => dispatch({ type: 'clear' })}>Clear</button>
    </>
  );
}

export default function App() {
  const [items, dispatch] = useReducer(cartReducer, []);
  return (
    <Cart value={{ items, dispatch }}>
      <Buttons />
    </Cart>
  );
}
```

In React 19 you can use the context itself as the provider. Older code writes `<Cart.Provider>`.

## Do not reach for it first

- Try passing props, or passing components as `children`.
- Every component that reads a context redraws when its value changes.
- For data from a server, use a data library (lesson 9).

## Worked example

All changes in one reducer, and `dispatch` shared by context. `reducer.ts`:

`src/reducer.ts`:

```ts
export type Application = { id: number; company: string; status: 'applied' | 'interview' };

export type Action =
  | { type: 'added'; company: string }
  | { type: 'moved'; id: number }
  | { type: 'removed'; id: number };

export function reducer(all: Application[], action: Action): Application[] {
  switch (action.type) {
    case 'added':
      return [...all, { id: Math.max(0, ...all.map((a) => a.id)) + 1, company: action.company, status: 'applied' }];
    case 'moved':
      return all.map((a) => (a.id === action.id ? { ...a, status: 'interview' } : a));
    case 'removed':
      return all.filter((a) => a.id !== action.id);
  }
}
```

`src/App.tsx`:

```tsx
import { createContext, use, useReducer, type Dispatch } from 'react';
import { reducer, type Action, type Application } from './reducer.ts';

const DispatchContext = createContext<Dispatch<Action> | null>(null);

function Row({ application }: { application: Application }) {
  const dispatch = use(DispatchContext)!; // no need to pass it down as a prop

  return (
    <li>
      {application.company}: {application.status}
      <button type="button" onClick={() => dispatch({ type: 'moved', id: application.id })}>Interview</button>
      <button type="button" onClick={() => dispatch({ type: 'removed', id: application.id })}>Remove</button>
    </li>
  );
}

export default function App() {
  const [all, dispatch] = useReducer(reducer, [{ id: 1, company: 'Acme', status: 'applied' }]);

  return (
    <DispatchContext value={dispatch}>
      <button type="button" onClick={() => dispatch({ type: 'added', company: 'Globex' })}>Add Globex</button>
      <ul>
        {all.map((application) => (
          <Row key={application.id} application={application} />
        ))}
      </ul>
    </DispatchContext>
  );
}
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Changing the old state inside a reducer | Return new objects. |
| Context for everything | Pass props until it hurts. |
| Fetching inside a reducer | A reducer only works out the next state. |

## Key takeaways

- Context shares, a reducer organises.
- Keep reducers pure.
- Use context for things many parts need, such as the user or theme.
