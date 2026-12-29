---
title: "Components and JSX"
description: "Write markup inside JavaScript and split a screen into parts."
order: 2
minutes: 13
level: "Beginner"
quiz:
  - question: "How do you write the class attribute in JSX?"
    options: ["className", "class-name", "cssClass"]
    answer: 0
    explain: "JSX is JavaScript, where class is already a reserved word."
  - question: "Why must a component name start with a capital letter?"
    options: ["So React can tell it from an HTML tag", "So the file is sorted to the top", "So it can use styles from CSS"]
    answer: 0
    explain: "Lowercase names are treated as HTML elements."
  - question: "What can go inside curly braces in JSX?"
    options: ["A JavaScript expression", "Any CSS rule you like", "A whole if statement"]
    answer: 0
    explain: "Expressions produce a value. An if statement does not."
task: "Take a plain HTML card from a project of yours and turn it into a Card component. Use it three times."
solution: |
  function Card() {
    return (
      <article className="card">
        <h2>Title</h2>
        <p>Short description.</p>
      </article>
    );
  }
  // <Card /> <Card /> <Card />
  // The next lesson gives each card its own text with props.
---

JSX looks like HTML inside your code. It is how a component says what to show.

## A component and its parts

```tsx
import type { ReactNode } from 'react';

const year = new Date().getFullYear();

function Panel({ children }: { children: ReactNode }) {
  return <section className="panel">{children}</section>;
}

export default function App() {
  return (
    <>
      <Panel>
        <h1>Courses</h1>
        <label htmlFor="search">Search</label>
        <input id="search" type="search" />
      </Panel>
      <footer style={{ marginTop: 24 }}>Updated in {year}</footer>
    </>
  );
}
```

## Rules that differ from HTML

| HTML | JSX |
|---|---|
| `class` | `className` |
| `for` | `htmlFor` |
| `style="margin-top: 24px"` | `style={{ marginTop: 24 }}` |
| `<br>` | `<br />` |
| `onclick` | `onClick` |

A component returns **one** thing. To return several elements without an extra `div`, wrap them in `<> </>`.

## Keep using good HTML

React does not make pages accessible by itself. Use real buttons, labels and headings, just as you would by hand.

## When to split

Make a new component when a part repeats, has its own job, or makes the file hard to read. One component per idea is a good start.

## Worked example

A card made of smaller parts:

`src/App.tsx`:

```tsx
import type { ReactNode } from 'react';

function Badge({ children }: { children: ReactNode }) {
  return <span className="badge">{children}</span>;
}

function ApplicationCard({ company, role, status }: { company: string; role: string; status: string }) {
  return (
    <article>
      <h2>{company}</h2>
      <p>
        {role} <Badge>{status}</Badge>
      </p>
    </article>
  );
}

export default function App() {
  return (
    <>
      <ApplicationCard company="Acme" role="Front-end developer" status="applied" />
      <ApplicationCard company="Globex" role="React developer" status="interview" />
    </>
  );
}
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| A component name in lower case | React treats it as an HTML tag. Start with a capital. |
| `class` instead of `className` | JSX uses `className`. |
| Returning two elements | Wrap them in `<>` and `</>`. |

## Key takeaways

- JSX is JavaScript that describes markup.
- Braces take expressions.
- Semantic HTML still matters.
