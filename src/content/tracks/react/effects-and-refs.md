---
title: "Effects and refs"
description: "Work with things outside React, and clean up after yourself."
order: 5
minutes: 15
level: "Intermediate"
quiz:
  - question: "What are effects for?"
    options: ["Keeping something outside React in step", "Calculating a value from props or state", "Responding directly to a button click"]
    answer: 0
    explain: "Timers, subscriptions and the browser are outside React."
  - question: "What should an effect with a timer return?"
    options: ["A function that stops the timer", "The current value of the timer", "A promise that never resolves"]
    answer: 0
    explain: "The clean-up runs before the effect runs again and when the component goes away."
  - question: "What happens when you change ref.current?"
    options: ["Nothing is redrawn", "The component redraws", "The page is reloaded"]
    answer: 0
    explain: "A ref keeps a value without causing a redraw."
task: "Save a text box to localStorage as the user types, and restore it when the page loads."
solution: |
  const [text, setText] = useState(() => localStorage.getItem('draft') ?? '');
  useEffect(() => {
    localStorage.setItem('draft', text);
  }, [text]);
  // The function inside useState runs only for the first render.
---

Most of a component is calculation: data in, markup out. An **effect** is for the rest: talking to something React does not control.

## An effect with clean-up

```tsx
import { useEffect, useRef, useState } from 'react';

export default function Stopwatch() {
  const [running, setRunning] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [running]);

  function reset() {
    setRunning(false);
    setSeconds(0);
    button.current?.focus();
  }

  return (
    <>
      <p>{seconds} s</p>
      <button type="button" ref={button} onClick={() => setRunning((r) => !r)}>
        {running ? 'Stop' : 'Start'}
      </button>
      <button type="button" onClick={reset}>Reset</button>
    </>
  );
}
```

The list at the end, `[running]`, says when to run the effect again: when `running` changes.

## You may not need an effect

| You want to | Do this |
|---|---|
| Work out a value from state | Calculate it while rendering |
| React to a click | Put the code in the click handler |
| Reset when an ID changes | Give the component `key={id}` |
| Listen to a timer or socket | Use an effect |

## Strict mode

In development, React runs effects twice to check your clean-up. If that breaks something, the clean-up is missing or wrong.

## Refs

A ref holds a value that does not affect the screen, or points to a real element so you can focus or measure it.

## Worked example

An effect for something outside React, and a ref for focus:

`src/App.tsx`:

```tsx
import { useEffect, useRef, useState } from 'react';

export default function App() {
  const [companies, setCompanies] = useState<string[]>([]);
  const input = useRef<HTMLInputElement>(null);

  // the tab title is outside React, so this needs an effect
  useEffect(() => {
    document.title = `${companies.length} applications`;
  }, [companies.length]);

  function add(data: FormData) {
    const company = String(data.get('company')).trim();
    if (company) setCompanies((all) => [...all, company]);
    input.current?.focus(); // ready for the next one
  }

  return (
    <form action={add}>
      <label>
        Company <input ref={input} name="company" />
      </label>
      <button>Add</button>
    </form>
  );
}
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| An effect to work out a value | Calculate it in the component. |
| A missing item in the dependency list | List what the effect reads. |
| Reading a ref while drawing | Read it in handlers and effects. |

## Key takeaways

- Effects are for the outside world.
- Return a clean-up.
- Refs remember without redrawing.
