---
title: "Networking"
description: "Load data and cope with a weak connection."
order: 9
minutes: 15
level: "Intermediate"
quiz:
  - question: "What must a phone app expect?"
    options: ["Slow or missing network","A constant fast network","A wired connection only"]
    answer: 0
    explain: "Show cached data and allow retry."
  - question: "When does fetch reject?"
    options: ["When the request itself fails","On every status above 200","When the body is large"]
    answer: 0
    explain: "Check response.ok too."
  - question: "What is a WebSocket for?"
    options: ["Two way live messages","Storing files on disk","Drawing native buttons"]
    answer: 0
    explain: "Chat is a common example."
task: "Load a public API list with loading, error, retry and empty states. Test in flight mode."
solution: |
  Check response.ok, catch errors, keep the last good data on screen.
---

`fetch` works as on the web.

```ts
export async function getJson<T>(url: string, ms = 8000): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) throw new Error(`Request failed: ${response.status}`);
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}
```

A data library such as TanStack Query handles caching and retries, as in the [React course](/courses/react/fetching-data/). Libraries such as `expo-network` tell you about connectivity. Use `WebSocket` for live updates.

Phones cannot reach your laptop through `localhost`. Use its network address while developing, and HTTPS in production.

## Worked example

A hook that loads the list, using `getJson` above (saved as `lib/get-json.ts`). It suits the API from the Full stack course:

`lib/use-applications.ts`:

```ts
import { useCallback, useEffect, useState } from 'react';
import type { Application } from './applications';
import { getJson } from './get-json';

// your computer's network address, not localhost, for example http://192.168.1.20:3000
const API = process.env.EXPO_PUBLIC_API_URL;

export function useApplications() {
  const [items, setItems] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setItems(await getJson<Application[]>(`${API}/applications`));
    } catch {
      setError('Could not load. Check your connection.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { items, loading, error, reload: load };
}
```

Put the address in `.env` as `EXPO_PUBLIC_API_URL`. Anything with that prefix is readable inside the app, so never put a secret there.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| `localhost` on a real phone | Use your computer’s network address. |
| A spinner for ever | Set a time limit and offer to retry. |
| A secret key in the app | Keep it on your server. |

## Key takeaways

- Always set a time limit.
- Design for offline.
- Never ship secret keys in the app.
