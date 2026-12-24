---
title: "Routing"
description: "Give each screen its own address."
order: 8
minutes: 11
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

## Key takeaways

- One screen, one address.
- Use `Link` inside the app.
- Handle the page that does not exist.
