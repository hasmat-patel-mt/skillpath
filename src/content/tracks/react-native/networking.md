---
title: "Networking"
description: "Load data and cope with a weak connection."
order: 9
minutes: 11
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

## Key takeaways

- Always set a time limit.
- Design for offline.
- Never ship secret keys in the app.
