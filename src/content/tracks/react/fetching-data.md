---
title: "Fetching data"
description: "Load from an API and handle waiting, failure and stale data."
order: 9
minutes: 13
level: "Intermediate"
quiz:
  - question: "Which states should a data screen handle?"
    options: ["Loading, error, empty and success", "Success only, the rest is rare", "Loading and success are enough"]
    answer: 0
    explain: "Users meet all four."
  - question: "What is the query key in TanStack Query for?"
    options: ["It names the data so it can be cached", "It is the password for the API call", "It sets how the list is sorted"]
    answer: 0
    explain: "Put every input of the request in the key."
  - question: "Does fetch throw an error for a 404 reply?"
    options: ["No, you have to check response.ok", "Yes, always, without any check", "Only when the reply has no body"]
    answer: 0
    explain: "fetch only rejects when the request itself fails."
task: "Load a list from a public API. Show loading, error with a retry button and empty states. Test the error by using a wrong address."
solution: |
  const { data, isPending, isError, refetch } = useQuery({ queryKey: ['todos'], queryFn: getTodos });
  if (isPending) return <p role="status">Loading...</p>;
  if (isError) return <p role="alert">Could not load. <button onClick={() => refetch()}>Retry</button></p>;
  if (data.length === 0) return <p>No todos.</p>;
---

Data from a server is not like other state. It can be slow, fail or go out of date. A data library handles that better than effects written by hand.

```bash
npm install @tanstack/react-query
```

## With TanStack Query

```tsx
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';

interface Todo { id: number; title: string }

async function getTodos(): Promise<Todo[]> {
  const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5');
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return response.json();
}

function Todos() {
  const { data, isPending, error } = useQuery({ queryKey: ['todos'], queryFn: getTodos });

  if (isPending) return <p role="status">Loading...</p>;
  if (error) return <p role="alert">{error.message}</p>;
  return <ul>{data.map((todo) => <li key={todo.id}>{todo.title}</li>)}</ul>;
}

const client = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={client}>
      <Todos />
    </QueryClientProvider>
  );
}
```

You get caching, retries and refreshing without writing them.

## Changing data

Use `useMutation` to send changes, then tell the cache that the old list is out of date with `queryClient.invalidateQueries`.

## Know the other choices

SWR is a smaller library. GraphQL apps often use Apollo or urql. A framework may load data on the server.

## Trust nothing from outside

`response.json()` can return anything, whatever your TypeScript type says. Check important data with a schema such as Zod.

## Key takeaways

- Handle all four states.
- Check `response.ok`.
- Let a library cache server data.
