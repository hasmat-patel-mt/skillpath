---
title: "Props, state and events"
description: "Pass data down, remember changes and respond to the user."
order: 3
minutes: 15
level: "Beginner"
quiz:
  - question: "What is the difference between props and state?"
    options: ["Props are passed in, state is remembered inside", "Props are for styles, state is for text", "Props can change, state never changes"]
    answer: 0
    explain: "A component reads its props and owns its state."
  - question: "You call setCount(count + 1) twice in one click. What happens?"
    options: ["The count goes up by one", "The count goes up by two", "React shows an error message"]
    answer: 0
    explain: "Both calls read the same old value. Use setCount(c => c + 1) to build on the latest."
  - question: "How should you add an item to an array in state?"
    options: ["Make a new array with the item in it", "Push into the old array and save it", "Edit the page to show the new item"]
    answer: 0
    explain: "React compares references, so give it a new array."
task: "Build a quantity picker with minus and plus buttons. It must not go below 1, and its starting value comes from a prop."
solution: |
  function Quantity({ start = 1 }: { start?: number }) {
    const [value, setValue] = useState(start);
    return (
      <p>
        <button type="button" disabled={value <= 1} onClick={() => setValue((v) => v - 1)} aria-label="Less">-</button>
        <output> {value} </output>
        <button type="button" onClick={() => setValue((v) => v + 1)} aria-label="More">+</button>
      </p>
    );
  }
---

**Props** are what a parent gives a component. **State** is what a component remembers between redraws.

## Both together

```tsx
import { useState } from 'react';

interface ProductProps {
  name: string;
  price: number;
  onAdd: (name: string) => void;
}

function Product({ name, price, onAdd }: ProductProps) {
  return (
    <li>
      {name}: ₹{price} <button type="button" onClick={() => onAdd(name)}>Add</button>
    </li>
  );
}

export default function Shop() {
  const [cart, setCart] = useState<string[]>([]);
  const add = (name: string) => setCart((items) => [...items, name]);

  return (
    <>
      <p role="status">In cart: {cart.length}</p>
      <ul>
        <Product name="Notebook" price={60} onAdd={add} />
        <Product name="Pen" price={20} onAdd={add} />
      </ul>
    </>
  );
}
```

Data goes **down** as props. Events come **up** by calling a function the parent passed in.

## Rules for state

- Never change it directly. Call the setter with a new value.
- When the new value depends on the old one, pass a function: `setCount((c) => c + 1)`.
- Keep the least state you can. If you can work a value out from other data, do not store it.

## Where state belongs

If two components need the same data, move the state to the closest parent they share. This is called **lifting state up**.

## Worked example

The form reports what was typed; the parent owns the list:

`src/App.tsx`:

```tsx
import { useState } from 'react';

function AddForm({ onAdd }: { onAdd: (company: string) => void }) {
  const [company, setCompany] = useState('');

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (!company.trim()) return;
        onAdd(company.trim());
        setCompany('');
      }}
    >
      <label>
        Company <input value={company} onChange={(e) => setCompany(e.target.value)} />
      </label>
      <button>Add</button>
    </form>
  );
}

export default function App() {
  const [companies, setCompanies] = useState<string[]>(['Acme']); // the parent owns the list

  return (
    <>
      <AddForm onAdd={(company) => setCompanies((all) => [...all, company])} />
      <p>{companies.length} applications</p>
      <ul>
        {companies.map((company) => (
          <li key={company}>{company}</li>
        ))}
      </ul>
    </>
  );
}
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| `list.push(item)` then setting it | React sees the same array. Make a new one. |
| Copying a prop into state | Use the prop. |
| The page reloads on submit | Call `event.preventDefault()`. |

## Key takeaways

- Props in, events out.
- State is replaced, never edited.
- Do not store what you can calculate.
