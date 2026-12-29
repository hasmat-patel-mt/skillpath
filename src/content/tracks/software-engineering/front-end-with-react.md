---
title: "A component framework: React"
description: "Build the interface from small pieces that redraw when the data changes."
order: 6
minutes: 20
level: "Intermediate"
quiz:
  - question: "What makes a React component draw again?"
    options: ["Its state or the values passed to it change", "Editing the page with querySelector", "A timer that runs a few times a second"]
    answer: 0
    explain: "Change the data through the state setter and React updates the page."
  - question: "Why does each item in a list need a stable key?"
    options: ["So React can tell which item is which", "So the list is sorted by that value", "So the items can be styled one by one"]
    answer: 0
    explain: "A position in the list changes when items move. An ID does not."
  - question: "Why does the effect that fetches data return a function?"
    options: ["To cancel the request if the component goes away", "To run the same request a second time", "To hand the data back to the parent"]
    answer: 0
    explain: "The returned function is the clean-up step."
task: "Add a Delete button to each task and a line that says how many are not done. Keep the buttons usable by keyboard and give each one a name that says which task it removes."
solution: |
  function remove(id: number) {
    setTasks((list) => list.filter((task) => task.id !== id));
  }
  const left = tasks.filter((task) => !task.done).length;

  // inside each <li>, after the label:
  <button type="button" aria-label={`Delete ${task.title}`} onClick={() => remove(task.id)}>
    Delete
  </button>

  // above the list. role="status" announces the change:
  <p role="status">{left} left to do</p>
---

Most front-end and full-stack job adverts ask for a component framework, and React is the one you will meet most. Your HTML, CSS and accessibility knowledge applies directly. What is new is that you describe the page **from the data**, instead of editing it by hand.

## Set up

```bash
npm create vite@latest tasks -- --template react-ts
```

## A component with state

```tsx
import { useState } from 'react';

interface Task { id: number; title: string; done: boolean }

export function TaskList({ initial }: { initial: Task[] }) {
  const [tasks, setTasks] = useState(initial);
  const [title, setTitle] = useState('');

  function add(event: { preventDefault(): void }) {
    event.preventDefault();
    const text = title.trim();
    if (!text) return;
    setTasks((list) => [...list, { id: Date.now(), title: text, done: false }]);
    setTitle('');
  }

  function toggle(id: number) {
    setTasks((list) => list.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  return (
    <>
      <form onSubmit={add}>
        <label htmlFor="title">New task</label>
        <input id="title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <button>Add</button>
      </form>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <label>
              <input type="checkbox" checked={task.done} onChange={() => toggle(task.id)} />
              {task.title}
            </label>
          </li>
        ))}
      </ul>
    </>
  );
}
```

Notice `htmlFor` in place of `for` (`class` becomes `className` too), and that you never change an existing list: you make a new one.

## Load data

```tsx
import { useEffect, useState } from 'react';

interface User { id: number; name: string }

export function Users() {
  const [users, setUsers] = useState<User[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch('https://jsonplaceholder.typicode.com/users', { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`Request failed: ${response.status}`);
        return response.json();
      })
      .then(setUsers)
      .catch((error) => {
        if (error.name !== 'AbortError') setFailed(true);
      });
    return () => controller.abort();
  }, []);

  if (failed) return <p role="alert">Could not load the list. Reload to try again.</p>;
  if (!users) return <p role="status">Loading…</p>;
  return <ul>{users.map((u) => <li key={u.id}>{u.name}</li>)}</ul>;
}
```

In a real project a framework such as Next.js, or a data library, handles much of this. Learn the plain version first so you know what they are doing.

## What interviewers look for

- State kept in one place, as low in the tree as it can be.
- Values you can work out (such as a count) are not stored as state.
- Loading, empty and failure states, not only success.
- Real buttons, labels and keyboard support. This is where you can stand out.

## Worked example

Add a count and a button that clears finished tasks. The count is worked out, not stored:

```tsx
import { useState } from 'react';

interface Task { id: number; title: string; done: boolean }

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, title: 'Write the form', done: false },
    { id: 2, title: 'Test it', done: false },
  ]);
  const left = tasks.filter((t) => !t.done).length; // worked out, never stored

  return (
    <>
      <p role="status">{left} left</p>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <label>
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => setTasks((all) => all.map((t) => (t.id === task.id ? { ...t, done: !t.done } : t)))}
              />
              {task.title}
            </label>
          </li>
        ))}
      </ul>
      <button type="button" disabled={left === tasks.length} onClick={() => setTasks((all) => all.filter((t) => !t.done))}>
        Clear done
      </button>
    </>
  );
}
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| A second piece of state for the count | Calculate it. |
| `task.done = true` | Make a new object. |
| Checkboxes with no label | Wrap the input in one. |

## Key takeaways

- The page is drawn from state.
- Make new objects and lists instead of editing old ones.
- Your accessibility habits are a selling point.
