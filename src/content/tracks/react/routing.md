---
title: "Routing"
description: "Give each screen its own address."
order: 8
minutes: 15
level: "Intermediate"
quiz:
  - question: "Why should screens have their own addresses?"
    options: ["So they can be shared and the back button works", "So the app downloads less code at once", "So the components can be shorter"]
    answer: 0
    explain: "People expect to bookmark and return to a screen."
  - question: "What does :id mean in the path /courses/:id?"
    options: ["A part of the address that varies", "A required password for the page", "An element with that HTML id"]
    answer: 0
    explain: "Read it in the loader or with useParams."
  - question: "What should you use for a link inside the app?"
    options: ["The Link component", "A button that reloads", "A form with no fields"]
    answer: 0
    explain: "Link changes the address without loading the whole page again."
task: "Add a list page and a detail page to an app. The detail page reads the ID from the address and shows a message for an unknown ID."
solution: |
  { path: '/courses/:id', loader: ({ params }) => courses.find((c) => c.id === params.id) ?? null, Component: Detail }
  function Detail() {
    const course = useLoaderData() as Course | null;
    return course ? <h1>{course.title}</h1> : <p>Course not found. <Link to="/">All courses</Link></p>;
  }
---

A React app is one page to the server. A **router** shows different screens for different addresses. React Router is a common choice, and TanStack Router is another.

```bash
npm install react-router
```

## Routes with data

```tsx
import { createBrowserRouter, Link, useLoaderData } from 'react-router';
import { RouterProvider } from 'react-router/dom';

const courses = [{ id: 'react', title: 'React' }, { id: 'astro', title: 'Astro' }];

function Home() {
  return (
    <ul>
      {courses.map((c) => (
        <li key={c.id}><Link to={`/courses/${c.id}`}>{c.title}</Link></li>
      ))}
    </ul>
  );
}

function Course() {
  const course = useLoaderData() as (typeof courses)[number] | undefined;
  return <h1>{course?.title ?? 'Course not found'}</h1>;
}

const router = createBrowserRouter([
  { path: '/', Component: Home },
  { path: '/courses/:id', loader: ({ params }) => courses.find((c) => c.id === params.id), Component: Course },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
```

A **loader** fetches what a screen needs before it is shown.

## Things users notice

- Set a page title for each screen.
- Move focus or announce the new screen for screen reader users.
- Show a helpful page for unknown addresses.
- Put filters and search text in the address, so they survive a refresh.

## Or use a framework

Next.js, React Router in framework mode and Astro can handle routing for you, and can render pages on the server.

## Worked example

What a router does underneath: it shows a view that matches the address. `use-hash.ts`:

`src/use-hash.ts`:

```ts
import { useSyncExternalStore } from 'react';

const subscribe = (changed: () => void) => {
  addEventListener('hashchange', changed);
  return () => removeEventListener('hashchange', changed);
};

// the part of the address after #, kept up to date
export const useHash = () => useSyncExternalStore(subscribe, () => location.hash.slice(1) || '/');
```

`src/App.tsx`:

```tsx
import { useHash } from './use-hash.ts';

const ALL = [
  { company: 'Acme', status: 'applied' },
  { company: 'Globex', status: 'interview' },
];

export default function App() {
  const path = useHash(); // "/", "/applied" or "/interview"
  const status = path.slice(1);
  const known = ['', 'applied', 'interview'].includes(status);

  return (
    <>
      <nav>
        <a href="#/">All</a> <a href="#/applied">Applied</a> <a href="#/interview">Interview</a>
      </nav>
      {known ? (
        <ul>
          {ALL.filter((a) => !status || a.status === status).map((a) => (
            <li key={a.company}>{a.company}</li>
          ))}
        </ul>
      ) : (
        <p>Page not found.</p>
      )}
    </>
  );
}
```

Use React Router for real apps. It adds nested screens, loaders and clean addresses.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| A `<button>` that changes the page | Use a link, so it can be opened in a new tab. |
| No view for an unknown address | Show “Page not found”. |
| A filter kept only in state | Put it in the address, so it can be shared. |

## Key takeaways

- One screen, one address.
- Use `Link` inside the app.
- Handle the page that does not exist.
