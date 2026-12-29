---
title: "What React is, and your first app"
description: "Set up a project and see a component change the page."
order: 1
minutes: 12
level: "Beginner"
quiz:
  - question: "What is the main idea of React?"
    options: ["Describe the page from data and let it update", "Select elements and change them one by one", "Write every page as a separate HTML file"]
    answer: 0
    explain: "You say what the screen should show for the current data. React makes the changes."
  - question: "Which tool should you use to start a new practice app?"
    options: ["Vite", "Create React App", "A script tag copied from a forum"]
    answer: 0
    explain: "Vite is current and fast. Create React App is no longer recommended."
  - question: "What is a component?"
    options: ["A function that returns what to show", "A file that holds only styles", "A server that stores the page data"]
    answer: 0
    explain: "Components are the building blocks of a React screen."
task: "Create a new app with Vite, delete the sample content and show your name, a short line about you and one button."
solution: |
  export default function App() {
    return (
      <main>
        <h1>Asha</h1>
        <p>I am learning React.</p>
        <button type="button">Say hello</button>
      </main>
    );
  }
---

React is a library for building screens from small pieces called **components**. You describe what the screen should look like for the data you have. When the data changes, React updates the page.

## Before you start

You should be comfortable with functions, arrays, objects and `import` in JavaScript. If not, take [the JavaScript course](/courses/from-html/) first.

## Create a project

You need a recent Node.js (20.19 or newer, or 22.12 or newer).

```bash
npm create vite@latest my-app -- --template react-ts
cd my-app
npm install
npm run dev
```

`react-ts` gives you React with TypeScript. Open the address the terminal prints.

## Your first component

Replace `src/App.tsx` with this:

```tsx
import { useState } from 'react';

export default function App() {
  const [likes, setLikes] = useState(0);

  return (
    <main>
      <h1>My first React app</h1>
      <button type="button" onClick={() => setLikes(likes + 1)}>
        Likes: {likes}
      </button>
    </main>
  );
}
```

You never tell the page to change its text. You change `likes`, and React redraws what depends on it.

## Using AI while you learn

AI tools write React quickly, and they also write out-of-date or broken React. Learn to read every line. Type the examples yourself, then ask a tool to explain what you do not understand.

## Worked example

The worked examples build pieces of a job tracker. Replace `src/App.tsx`:

`src/App.tsx`:

```tsx
import { useState } from 'react';

export default function App() {
  const [sent, setSent] = useState(0);

  return (
    <main>
      <h1>Job tracker</h1>
      <button type="button" onClick={() => setSent((n) => n + 1)}>
        Applications sent: {sent}
      </button>
      {sent >= 3 && <p role="status">A good day’s work.</p>}
    </main>
  );
}
```

Click three times and the message appears. You never touch the page: you change `sent`.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Changing the DOM yourself | Change state and let React draw. |
| `count++` on state | Use the setter. |
| Calling the handler while drawing: `onClick={save()}` | Pass the function: `onClick={save}`. |

## Key takeaways

- A screen is made of components.
- You change data, not the page.
- Start with Vite and TypeScript.
