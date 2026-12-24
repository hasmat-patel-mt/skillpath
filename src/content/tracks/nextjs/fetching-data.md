---
title: "Fetching data"
description: "Read data on the server, in parallel where you can."
order: 8
minutes: 13
level: "Intermediate"
quiz:
  - question: "Is fetch cached by default in current Next.js?"
    options: ["No","Yes, for one year","Yes, until a rebuild"]
    answer: 0
    explain: "Ask for caching when you want it."
  - question: "How do you start two independent requests together?"
    options: ["Promise.all","Await one, then the other","Put them in two files"]
    answer: 0
    explain: "Waiting in turn adds the times together."
  - question: "Why filter by user on the server?"
    options: ["The browser cannot be trusted","It makes the fonts load faster","It removes the need for sign in"]
    answer: 0
    explain: "Only server checks protect data."
task: "Load a course and its lessons together and compare the time with loading them in turn."
solution: |
  const [course, lessons] = await Promise.all([getCourse(), getLessons()]);
---

A Server Component can simply await.

```tsx
async function getJson(url: string) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return response.json();
}

export default async function Page() {
  const [user, posts] = await Promise.all([
    getJson('https://jsonplaceholder.typicode.com/users/1'),
    getJson('https://jsonplaceholder.typicode.com/users/1/posts'),
  ]);
  return <h1>{user.name}: {posts.length} posts</h1>;
}
```

You can also query a database directly. `React.cache` shares the result within one request, and calling such a function early preloads it.

In client components, use a library such as SWR or TanStack Query, or pass a promise down and read it with `use`.

## Key takeaways

- Fetch where the data is needed.
- Parallel when independent.
- Return only the fields the page needs.
