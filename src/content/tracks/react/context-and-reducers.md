---
title: "Context and reducers"
description: "Share data without passing it through every level."
order: 6
minutes: 12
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

## Key takeaways

- Context shares, a reducer organises.
- Keep reducers pure.
- Use context for things many parts need, such as the user or theme.
