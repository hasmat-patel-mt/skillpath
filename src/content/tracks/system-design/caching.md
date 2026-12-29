---
title: "Caching"
description: "Answer faster by keeping a copy, and know when it goes stale."
order: 9
minutes: 16
level: "Intermediate"
quiz:
  - question: "In cache-aside, what happens on a miss?"
    options: ["Load from the source, then store it", "Return an error to the user", "Wait until the cache fills itself"]
    answer: 0
    explain: "The application manages the cache."
  - question: "What is the risk of write-behind?"
    options: ["Data can be lost before it is saved", "Every write becomes much slower", "Reads can never use the cache"]
    answer: 0
    explain: "The cache accepts the write and saves it later."
  - question: "Why add randomness to expiry times?"
    options: ["So entries do not all expire together", "So the values are harder to read", "So the cache uses less disk space"]
    answer: 0
    explain: "A crowd of misses at once can overload the database."
task: "Add an invalidate(key) function to the cache and test that the next get loads again."
solution: |
  return { get, invalidate: (key: string) => { store.delete(key); } };
  // call it after every write that changes the value
---

A cache keeps a copy closer or in a faster place.

## Where caches live

Browser, CDN, web server, application (such as Redis) and database.

## Cache-aside with expiry

```ts
export function createCache<T>(load: (key: string) => Promise<T>, ttlMs: number, now = Date.now) {
  const store = new Map<string, { value: T; expires: number }>();
  return {
    async get(key: string) {
      const hit = store.get(key);
      if (hit && hit.expires > now()) return hit.value;
      const value = await load(key);
      store.set(key, { value, expires: now() + ttlMs });
      return value;
    },
  };
}
```

## Strategies

| Strategy | How |
|---|---|
| Cache-aside | The app reads the cache, loads on a miss |
| Write-through | Writes go to cache and database together |
| Write-behind | Write the cache now, the database later |
| Refresh-ahead | Reload popular items before they expire |

## Watch for

Stale data, one user's data being served to another, and a memory limit: decide what gets evicted, often the least recently used.

## Worked example

Save the `createCache` function above as `cache.ts`, and this beside it as `stampede.mjs`. Run `node stampede.mjs`:

```js
import { createCache } from './cache.ts';

let loads = 0;
async function slowLoad(key) {
  loads++;
  await new Promise((resolve) => setTimeout(resolve, 100));
  return `page ${key}`;
}

// 100 visitors arrive at once while the cache is empty
const visit = (cache) => Promise.all(Array.from({ length: 100 }, () => cache.get('home')));

await visit(createCache(slowLoad, 1000));
console.log('plain cache: ', loads, 'loads');

// the fix: share a load that is already running
function shared(load) {
  const running = new Map();
  return (key) => {
    if (!running.has(key)) running.set(key, load(key).finally(() => running.delete(key)));
    return running.get(key);
  };
}

loads = 0;
await visit(createCache(shared(slowLoad), 1000));
console.log('shared loads:', loads, 'load');
```

You should see:

```text
plain cache:  100 loads
shared loads: 1 load
```

The cache is correct, but while it is empty every visitor loads at once. This is a **cache stampede**. Sharing the load that is already running stops it.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| One person sees another’s data | Put the person in the cache key, or do not cache it. |
| An old value after an edit | Delete the key when you write. |
| The database falls over when the cache restarts | Share running loads and warm popular keys. |

## Key takeaways

- Cache what is read much and changes little.
- Plan invalidation before adding the cache.
- The system must cope when it is empty.
